package com.example.api.dto;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.Test;

class ScatterPointDTOTest {

    @Test
    void constructor_setsAllFields() {
        ScatterPointDTO dto = new ScatterPointDTO("Ontario", 2020.0, 14.3);

        assertEquals("Ontario", dto.getGeo());
        assertEquals(2020.0, dto.getX());
        assertEquals(14.3, dto.getY());
    }

    @Test
    void constructor_handlesNullGeo() {
        ScatterPointDTO dto = new ScatterPointDTO(null, 1.0, 2.0);
        assertNull(dto.getGeo());
    }

    @Test
    void constructor_handlesNullCoordinates() {
        ScatterPointDTO dto = new ScatterPointDTO("Alberta", null, null);
        assertNull(dto.getX());
        assertNull(dto.getY());
    }
}
