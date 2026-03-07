package com.example.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.api.model.ScatterplotData;

@Repository
public interface ScatterplotRepository extends JpaRepository<ScatterplotData, Long> {

    List<ScatterplotData> findByGeo(String geo);
    List<ScatterplotData> findByFacilityType(String facilityType);
    List<ScatterplotData> findByGeoAndFacilityType(String geo, String facilityType);

    @Query("SELECT DISTINCT s.geo FROM ScatterplotData s ORDER BY s.geo")
    List<String> findDistinctGeo();

    @Query("SELECT DISTINCT s.facilityType FROM ScatterplotData s ORDER BY s.facilityType")
    List<String> findDistinctFacilityType();
}