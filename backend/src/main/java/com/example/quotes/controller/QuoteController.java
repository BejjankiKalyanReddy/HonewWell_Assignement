package com.example.quotes.controller;

import com.example.quotes.model.*;
import com.example.quotes.service.QuoteService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quotes")
@CrossOrigin(origins = "*")
public class QuoteController {

    private final QuoteService service;

    public QuoteController(QuoteService service) {
        this.service = service;
    }

    @PostMapping
    public Quote create(@RequestBody Quote q) {
        if (q.name == null || q.phone == null || q.location == null) {
            throw new IllegalArgumentException("Missing fields");
        }
        return service.create(q);
    }

    @GetMapping
    public List<Quote> list(@RequestParam(required = false) String status) {
        return service.list(status);
    }

    @PatchMapping("/{id}")
    public Quote update(
            @PathVariable String id,
            @RequestBody UpdateRequest body) {
        return service.updateStatus(id, body.status, body.comment);
    }

    static class UpdateRequest {
        public QuoteStatus status;
        public String comment;
    }
}
