package com.example.quotes.service;

import com.example.quotes.model.*;
import com.example.quotes.util.JsonStore;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class QuoteService {

    private final JsonStore<Quote> store = new JsonStore<>("src/main/resources/quotes.json", Quote[].class);

    public Quote create(Quote q) {
        q.id = UUID.randomUUID().toString();
        q.submittedAt = Instant.now();
        q.updatedAt = q.submittedAt;
        q.status = QuoteStatus.PENDING;

        List<Quote> all = store.readAll();
        all.add(q);
        store.writeAll(all);
        return q;
    }

    public List<Quote> list(String status) {
        List<Quote> all = store.readAll();
        if (status == null)
            return all;
        return all.stream()
                .filter(q -> q.status.name().equalsIgnoreCase(status))
                .collect(Collectors.toList());
    }

    public Quote updateStatus(String id, QuoteStatus status, String comment) {
        List<Quote> all = store.readAll();
        for (Quote q : all) {
            if (q.id.equals(id)) {
                q.status = status;
                q.adminComment = comment;
                q.updatedAt = Instant.now();
                store.writeAll(all);
                return q;
            }
        }
        throw new RuntimeException("Quote not found");
    }
}
