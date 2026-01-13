package com.example.quotes.controller;



import com.example.quotes.model.InternetPackage;
import com.example.quotes.service.PackageService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@CrossOrigin
public class PackageController {

    private final PackageService service;

    public PackageController(PackageService service) {
        this.service = service;
    }

    @GetMapping
    public List<InternetPackage> list() {
        return service.getAll();
    }
}
