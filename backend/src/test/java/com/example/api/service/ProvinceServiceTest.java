package com.example.api.service;

import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.repository.ScatterplotRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class ProvinceServiceTest {

    @Mock
    private ScatterplotRepository repo;

    @InjectMocks
    private ProvinceService provinceService;

    @Test
    public void getAverageScoreByProvince_ReturnsList() {
        List<ProvinceScoreDTO> mockScores = Arrays.asList(
                new ProvinceScoreDTO("Ontario", 75.5),
                new ProvinceScoreDTO("Quebec", 68.2)
        );

        when(repo.findAverageScoreByProvince()).thenReturn(mockScores);

        List<ProvinceScoreDTO> result = provinceService.getAverageScoreByProvince();

        assertEquals(2, result.size());
        assertEquals("Ontario", result.get(0).getGeo());
        assertEquals(75.5, result.get(0).getAvgScore());
    }
}
