package com.example.api;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.lenient;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import com.example.api.dto.ScatterPointDTO;
import com.example.api.dto.ProvinceHeatmapDTO;
import com.example.api.model.ScatterplotData;
import com.example.api.repository.ScatterplotRepository;
import com.example.api.service.ProvinceService;
import com.example.api.service.ScatterplotService;

@ExtendWith(MockitoExtension.class)
class ApplicationTest {

  @Mock
  private ScatterplotRepository repo;

  @InjectMocks
  private ScatterplotService service;

  @InjectMocks
  private ProvinceService provinceService;

  private ScatterplotData mockRow;

  @BeforeEach
  void setUp() {
    lenient().when(repo.findWithFilters(any(), any())).thenCallRealMethod();
    mockRow = new ScatterplotData();
    mockRow.setGeo("Ontario");
    mockRow.setRefDate(2020);
    mockRow.setValuePct(new BigDecimal("14.3"));
    mockRow.setConditionRating("Poor");
    mockRow.setFacilityType("Hospital");
  }

  @Test
  void getAvailableVariables_returnsAllThreeVariables() {
    Map<String, String> variables = service.getAvailableVariables();
    assertEquals(3, variables.size());
    assertTrue(variables.containsKey("ref_date"));
    assertTrue(variables.containsKey("value_pct"));
    assertTrue(variables.containsKey("condition_rating"));
  }

  @Test
  void getDistinctGeo_returnsRepoResults() {
    when(repo.findDistinctGeo()).thenReturn(List.of("Ontario", "Alberta"));
    List<String> result = service.getDistinctGeo();
    assertEquals(2, result.size());
    assertEquals("Ontario", result.get(0));
  }

  @Test
  void getDistinctFacilityType_returnsRepoResults() {
    when(repo.findDistinctFacilityType()).thenReturn(List.of("Hospital", "School"));
    List<String> result = service.getDistinctFacilityType();
    assertEquals(2, result.size());
    assertEquals("Hospital", result.get(0));
  }

  @Test
  void getScatterPoints_invalidXVariable_throwsBadRequest() {
    ResponseStatusException ex = assertThrows(ResponseStatusException.class, () ->
      service.getScatterPoints("invalid_x", "value_pct", null, null)
    );
    assertEquals(400, ex.getStatusCode().value());
  }

  @Test
  void getScatterPoints_invalidYVariable_throwsBadRequest() {
    ResponseStatusException ex = assertThrows(ResponseStatusException.class, () ->
      service.getScatterPoints("ref_date", "invalid_y", null, null)
    );
    assertEquals(400, ex.getStatusCode().value());
  }

  @Test
  void getScatterPoints_noFilters_callsFindAll() {
    when(repo.findAll()).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "ref_date", "value_pct", null, null
    );
    assertEquals(1, result.size());
    assertEquals("Ontario", result.get(0).getGeo());
    assertEquals(2020.0, result.get(0).getX());
    assertEquals(14.3, result.get(0).getY(), 0.01);
  }

  @Test
  void getScatterPoints_geoFilter_callsFindByGeo() {
    when(repo.findByGeo("Ontario")).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "ref_date", "value_pct", "Ontario", null
    );
    assertEquals(1, result.size());
    assertEquals("Ontario", result.get(0).getGeo());
  }

  @Test
  void getScatterPoints_facilityTypeFilter_callsFindByFacilityType() {
    when(repo.findByFacilityType("Hospital")).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "ref_date", "value_pct", null, "Hospital"
    );
    assertEquals(1, result.size());
  }

  @Test
  void getScatterPoints_bothFilters_callsFindByGeoAndFacilityType() {
    when(repo.findByGeoAndFacilityType("Ontario", "Hospital")).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "ref_date", "value_pct", "Ontario", "Hospital"
    );
    assertEquals(1, result.size());
  }

  @Test
  void getScatterPoints_conditionRatingVariable_convertsToOrdinal() {
    when(repo.findAll()).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "condition_rating", "value_pct", null, null
    );
    assertEquals(2.0, result.get(0).getX());
  }

  @Test
  void getScatterPoints_nullValuePct_filteredOut() {
    mockRow.setValuePct(null);
    when(repo.findAll()).thenReturn(List.of(mockRow));
    List<ScatterPointDTO> result = service.getScatterPoints(
      "ref_date", "value_pct", null, null
    );
    assertEquals(0, result.size());
  }

  @Test
  void getProvinceSummary_aggregatesAccessibleAndPoorCondition() {
    ScatterplotData poor = new ScatterplotData();
    poor.setGeo("Ontario");
    poor.setRefDate(2020);
    poor.setFacilityType("Hospital");
    poor.setConditionRating("Poor");
    poor.setValuePct(new BigDecimal("20.0"));

    ScatterplotData good = new ScatterplotData();
    good.setGeo("Ontario");
    good.setRefDate(2020);
    good.setFacilityType("Hospital");
    good.setConditionRating("Good");
    good.setValuePct(new BigDecimal("80.0"));

    when(repo.findAll()).thenReturn(List.of(poor, good));

    List<ProvinceHeatmapDTO> result = provinceService.getProvinceSummary(null, null);

    assertEquals(1, result.size());
    assertEquals("Ontario", result.get(0).getGeo());
    assertEquals(1L, result.get(0).getTotalFacilities());
    assertEquals(80.0, result.get(0).getAccessiblePct(), 0.01);
    assertEquals(20.0, result.get(0).getPoorConditionPct(), 0.01);
    assertEquals(3.6, result.get(0).getConditionScore(), 0.01);
  }

  @Test
  void getProvinceSummary_respectsFacilityTypeFilter() {
    when(repo.findByFacilityType("Hospital")).thenReturn(List.of(mockRow));

    List<ProvinceHeatmapDTO> result = provinceService.getProvinceSummary(null, "Hospital");

    assertEquals(1, result.size());
    assertEquals("Ontario", result.get(0).getGeo());
    assertEquals(1L, result.get(0).getTotalFacilities());
    assertEquals(0.0, result.get(0).getAccessiblePct(), 0.01);
    assertEquals(14.3, result.get(0).getPoorConditionPct(), 0.01);
  }
}
