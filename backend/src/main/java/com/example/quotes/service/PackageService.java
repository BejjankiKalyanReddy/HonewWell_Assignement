package com.example.quotes.service;

import com.example.quotes.model.InternetPackage;
import com.example.quotes.util.JsonStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PackageService {
    private final JsonStore<InternetPackage> store = new JsonStore<>("src/main/resources/packages.json",
            InternetPackage[].class);

    public List<InternetPackage> getAll() {
        return store.readAll();
    }
}
