package com.example.api.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.api.dto.ProvinceHeatmapDTO;
import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.model.ScatterplotData;
import com.example.api.repository.ScatterplotRepository;

@Service
public class ProvinceService {

    private final ScatterplotRepository repo;

    private static final Map<String, Double> CONDITION_ORDINAL = Map.of(
        "Very poor", 1.0,
        "Poor", 2.0,
        "Fair", 3.0,
        "Good", 4.0,
        "Very good", 5.0
    );

    public ProvinceService(ScatterplotRepository repo) {
        this.repo = repo;
    }

    public List<ProvinceScoreDTO> getAverageScoreByProvince() {
        return repo.findAverageScoreByProvince();
    }

    public List<ProvinceHeatmapDTO> getProvinceSummary(String geo, String facilityType) {
        List<ScatterplotData> rows = loadRows(geo, facilityType);
        Map<String, Map<String, ObservationAggregate>> provinces = new LinkedHashMap<>();

        for (ScatterplotData row : rows) {
            String province = row.getGeo();
            String observationKey = buildObservationKey(row);

            provinces
                .computeIfAbsent(province, ignored -> new LinkedHashMap<>())
                .computeIfAbsent(observationKey, ignored -> new ObservationAggregate())
                .include(row);
        }

        return provinces.entrySet().stream()
            .map((entry) -> toDto(entry.getKey(), entry.getValue()))
            .toList();
    }

    private List<ScatterplotData> loadRows(String geo, String facilityType) {
        if (geo != null && facilityType != null) {
            return repo.findByGeoAndFacilityType(geo, facilityType);
        }
        if (geo != null) {
            return repo.findByGeo(geo);
        }
        if (facilityType != null) {
            return repo.findByFacilityType(facilityType);
        }
        return repo.findAll();
    }

    private String buildObservationKey(ScatterplotData row) {
        String dguid = row.getDguid() == null ? "" : row.getDguid();
        return row.getRefDate() + "|" + row.getFacilityType() + "|" + dguid;
    }

    private ProvinceHeatmapDTO toDto(String geo, Map<String, ObservationAggregate> observations) {
        int totalFacilities = observations.size();
        if (totalFacilities == 0) {
            return new ProvinceHeatmapDTO(geo, 0, 0.0, 0.0, 0.0);
        }

        double poorConditionPct = observations.values().stream()
            .mapToDouble(ObservationAggregate::getPoorPct)
            .average()
            .orElse(0.0);
        double accessiblePct = observations.values().stream()
            .mapToDouble(ObservationAggregate::getAccessiblePct)
            .average()
            .orElse(0.0);
        double conditionScore = observations.values().stream()
            .mapToDouble(ObservationAggregate::getConditionScore)
            .average()
            .orElse(0.0);

        return new ProvinceHeatmapDTO(
            geo,
            totalFacilities,
            round(accessiblePct),
            round(poorConditionPct),
            round(conditionScore)
        );
    }

    private double round(double value) {
        return BigDecimal.valueOf(value).setScale(2, RoundingMode.HALF_UP).doubleValue();
    }

    private static final class ObservationAggregate {
        private double poorPct;
        private double accessiblePct;
        private double weightedConditionTotal;

        private void include(ScatterplotData row) {
            double pct = row.getValuePct() == null ? 0.0 : row.getValuePct().doubleValue();
            if ("Poor".equals(row.getConditionRating()) || "Very poor".equals(row.getConditionRating())) {
                poorPct += pct;
            } else {
                accessiblePct += pct;
            }

            Double score = CONDITION_ORDINAL.get(row.getConditionRating());
            if (score != null) {
                weightedConditionTotal += score * pct;
            }
        }

        private double getPoorPct() {
            return poorPct;
        }

        private double getAccessiblePct() {
            return accessiblePct;
        }

        private double getConditionScore() {
            return weightedConditionTotal / 100.0;
        }
    }
}
