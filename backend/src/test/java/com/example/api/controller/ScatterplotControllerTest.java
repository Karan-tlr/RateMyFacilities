package com.example.api.controller;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.web.server.ResponseStatusException;

import com.example.api.dto.ScatterPointDTO;
import com.example.api.service.ScatterplotService;

@WebMvcTest(ScatterplotController.class)
class ScatterplotControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ScatterplotService service;

    @Test
    void getVariables_returnsMap() throws Exception {
        when(service.getAvailableVariables())
            .thenReturn(Map.of("ref_date", "Year", "value_pct", "Value (%)"));

        mockMvc.perform(get("/api/scatterplot/variables"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.ref_date", is("Year")));
    }

    @Test
    void getGeoOptions_returnsList() throws Exception {
        when(service.getDistinctGeo())
            .thenReturn(List.of("Ontario", "Alberta"));

        mockMvc.perform(get("/api/scatterplot/filters/geo"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(2)))
            .andExpect(jsonPath("$[0]", is("Ontario")));
    }

    @Test
    void getFacilityTypeOptions_returnsList() throws Exception {
        when(service.getDistinctFacilityType())
            .thenReturn(List.of("Hospital", "School"));

        mockMvc.perform(get("/api/scatterplot/filters/facility-type"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(2)))
            .andExpect(jsonPath("$[1]", is("School")));
    }

    @Test
    void getScatterPoints_defaultParams_returnsPoints() throws Exception {
        ScatterPointDTO point = new ScatterPointDTO("Ontario", 2020.0, 14.3);
        when(service.getScatterPoints(
            eq("ref_date"), eq("value_pct"), isNull(), isNull()))
            .thenReturn(List.of(point));

        mockMvc.perform(get("/api/scatterplot/points"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)))
            .andExpect(jsonPath("$[0].geo", is("Ontario")))
            .andExpect(jsonPath("$[0].x", is(2020.0)))
            .andExpect(jsonPath("$[0].y", is(14.3)));
    }

    @Test
    void getScatterPoints_withGeoFilter_passesParam() throws Exception {
        when(service.getScatterPoints(
            eq("ref_date"), eq("value_pct"), eq("Ontario"), isNull()))
            .thenReturn(List.of(new ScatterPointDTO("Ontario", 2020.0, 14.3)));

        mockMvc.perform(get("/api/scatterplot/points")
                .param("geo", "Ontario"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void getScatterPoints_invalidVariable_returns400() throws Exception {
        when(service.getScatterPoints(
            eq("bad_var"), eq("value_pct"), isNull(), isNull()))
            .thenThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid variable"));

        mockMvc.perform(get("/api/scatterplot/points")
                .param("x", "bad_var"))
            .andExpect(status().isBadRequest());
    }
}
