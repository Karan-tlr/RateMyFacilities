package com.example.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.api.dto.DashboardDTO;
import com.example.api.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

  private final DashboardService dashboardService;

  public DashboardController(DashboardService dashboardService) {
    this.dashboardService = dashboardService;
  }

  // GET /api/dashboard/summary
  // Optional filters: ?geo=Ontario  or  ?facilityType=Hospital  or  both
  @GetMapping("/summary")
  public DashboardDTO getSummary(
    @RequestParam(required = false) String geo,
    @RequestParam(required = false) String facilityType
  ) {
    return dashboardService.getSummary(geo, facilityType);
  }
}