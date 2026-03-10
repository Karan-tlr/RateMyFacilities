package com.example.api;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import com.example.api.service.ScatterplotService;

class ApplicationTest {

  private final ScatterplotService service = new ScatterplotService(null);

  @Test
  void getAvailableVariables_returnsAllThreeVariables() {
    Map<String, String> variables = service.getAvailableVariables();
    assertEquals(3, variables.size());
    assertTrue(variables.containsKey("ref_date"));
    assertTrue(variables.containsKey("value_pct"));
    assertTrue(variables.containsKey("condition_rating"));
  }

 @Test
  void getScatterPoints_invalidXVariable_throwsBadRequest() {
    ResponseStatusException ex = assertThrows(ResponseStatusException.class, () ->
      service.getScatterPoints("invalid_x", "value_pct", null, null)
    );
    assertEquals(400, ex.getStatusCode().value());
}

@Test
  void getScatterPoints_invalidYVariable_throwsBadRequest() {
    ResponseStatusException ex = assertThrows(ResponseStatusException.class, () ->
      service.getScatterPoints("ref_date", "invalid_y", null, null)
    );
    assertEquals(400, ex.getStatusCode().value());
}
}