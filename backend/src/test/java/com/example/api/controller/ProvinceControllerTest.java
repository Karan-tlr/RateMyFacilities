package com.example.api.controller;

import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.service.ProvinceService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProvinceController.class)
public class ProvinceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProvinceService provinceService;

    @Test
    public void getProvinceScores_ReturnsList() throws Exception {
        List<ProvinceScoreDTO> mockScores = Arrays.asList(
                new ProvinceScoreDTO("Ontario", 75.5),
                new ProvinceScoreDTO("Quebec", 68.2)
        );

        when(provinceService.getAverageScoreByProvince()).thenReturn(mockScores);

        mockMvc.perform(get("/api/provinces/scores"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].geo").value("Ontario"))
                .andExpect(jsonPath("$[0].avgScore").value(75.5))
                .andExpect(jsonPath("$[1].geo").value("Quebec"))
                .andExpect(jsonPath("$[1].avgScore").value(68.2));
    }
}
