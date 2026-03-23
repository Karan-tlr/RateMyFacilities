package com.example.api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.dto.ProvinceHeatmapDTO;
import com.example.api.service.ProvinceService;

@RestController
@RequestMapping("/api/provinces")
public class ProvinceController {

    private final ProvinceService provinceService;

    public ProvinceController(ProvinceService provinceService) {
        this.provinceService = provinceService;
    }

    //GET /api/provinces/scores
    // Returns average score per province for map coloring
    @RequestMapping("/scores")
    public List<ProvinceScoreDTO> getProvinceScores(){
        return provinceService.getAverageScoreByProvince();
    }

    @GetMapping("/summary")
    public List<ProvinceHeatmapDTO> getProvinceSummary(
        @RequestParam(required = false) String geo,
        @RequestParam(required = false) String facilityType
    ) {
        return provinceService.getProvinceSummary(geo, facilityType);
    }
}
