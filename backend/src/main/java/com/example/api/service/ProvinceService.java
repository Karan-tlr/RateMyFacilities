package com.example.api.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.repository.ScatterplotRepository;
@Service
public class ProvinceService {
    
    private final ScatterplotRepository repo;

    public ProvinceService(ScatterplotRepository repo){
        this.repo = repo;
    }

    public List<ProvinceScoreDTO> getAverageScoreByProvince(){
        return repo.findAverageScoreByProvince();
    }
}
