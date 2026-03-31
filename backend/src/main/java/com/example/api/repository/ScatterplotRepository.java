package com.example.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.api.dto.ProvinceScoreDTO;
import com.example.api.model.ScatterplotData;

@Repository
public interface ScatterplotRepository extends JpaRepository<ScatterplotData, Long> {

  List<ScatterplotData> findByGeo(String geo);
  List<ScatterplotData> findByFacilityType(String facilityType);
  List<ScatterplotData> findByGeoAndFacilityType(String geo, String facilityType);

  default List<ScatterplotData> findWithFilters(String geo, String facilityType) {
      if (geo != null && facilityType != null) {
          return findByGeoAndFacilityType(geo, facilityType);
      }
      if (geo != null) {
          return findByGeo(geo);
      }
      if (facilityType != null) {
          return findByFacilityType(facilityType);
      }
      return findAll();
  }

  @Query("SELECT DISTINCT s.geo FROM ScatterplotData s ORDER BY s.geo")
  List<String> findDistinctGeo();

  @Query("SELECT DISTINCT s.facilityType FROM ScatterplotData s ORDER BY s.facilityType")
  List<String> findDistinctFacilityType();

  @Query("""
      Select new com.example.api.dto.ProvinceScoreDTO(
        s.geo,
        AVG(CASE s.conditionRating
          WHEN 'Very poor' THEN 1.0
          WHEN 'Poor' THEN 2.0
          WHEN 'Fair' THEN 3.0
          WHEN 'Good' THEN 4.0
          WHEN 'Very good' THEN 5.0
          ELSE 0.0
        End)
    )
    FROM ScatterplotData s
    GROUP BY s.geo
    ORDER BY s.geo
    """)
  List<ProvinceScoreDTO> findAverageScoreByProvince();
}