package com.example.api.controller;

import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.when;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import com.example.api.dto.ProvinceHeatmapDTO;
import com.example.api.service.ProvinceService;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProvinceController.class)
class ProvinceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProvinceService provinceService;

    @Test
    void getProvinceSummary_withoutFilters_returnsSummaries() throws Exception {
        when(provinceService.getProvinceSummary(isNull(), isNull()))
            .thenReturn(List.of(new ProvinceHeatmapDTO("Ontario", 12L, 81.4, 18.6, 3.9)));

        mockMvc.perform(get("/api/provinces/summary"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)))
            .andExpect(jsonPath("$[0].geo", is("Ontario")))
            .andExpect(jsonPath("$[0].totalFacilities", is(12)))
            .andExpect(jsonPath("$[0].accessiblePct", is(81.4)));
    }

    @Test
    void getProvinceSummary_withFilters_passesParams() throws Exception {
        when(provinceService.getProvinceSummary(eq("Ontario"), eq("Hospitals")))
            .thenReturn(List.of(new ProvinceHeatmapDTO("Ontario", 4L, 76.0, 24.0, 3.6)));

        mockMvc.perform(get("/api/provinces/summary")
                .param("geo", "Ontario")
                .param("facilityType", "Hospitals"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].poorConditionPct", is(24.0)));
    }
}
