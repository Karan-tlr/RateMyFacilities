package com.example.api.model;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.Test;

class ScatterplotDataTest {

    @Test
    void gettersAndSetters_refDate() {
        ScatterplotData data = new ScatterplotData();
        data.setRefDate(2021);
        assertEquals(2021, data.getRefDate());
    }

    @Test
    void gettersAndSetters_geo() {
        ScatterplotData data = new ScatterplotData();
        data.setGeo("Quebec");
        assertEquals("Quebec", data.getGeo());
    }

    @Test
    void gettersAndSetters_facilityType() {
        ScatterplotData data = new ScatterplotData();
        data.setFacilityType("Bridge");
        assertEquals("Bridge", data.getFacilityType());
    }

    @Test
    void gettersAndSetters_conditionRating() {
        ScatterplotData data = new ScatterplotData();
        data.setConditionRating("Good");
        assertEquals("Good", data.getConditionRating());
    }

    @Test
    void gettersAndSetters_valuePct() {
        ScatterplotData data = new ScatterplotData();
        data.setValuePct(new BigDecimal("45.67"));
        assertEquals(new BigDecimal("45.67"), data.getValuePct());
    }

    @Test
    void gettersAndSetters_dguid() {
        ScatterplotData data = new ScatterplotData();
        data.setDguid("2021A000235");
        assertEquals("2021A000235", data.getDguid());
    }

    @Test
    void defaultValues_areNull() {
        ScatterplotData data = new ScatterplotData();
        assertNull(data.getId());
        assertNull(data.getRefDate());
        assertNull(data.getGeo());
        assertNull(data.getValuePct());
    }
}
