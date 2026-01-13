package com.example.quotes.model;

import java.time.Instant;

public class Quote {
    public String id;
    public Instant submittedAt;
    public Instant updatedAt;
    public QuoteStatus status;
    public String name;
    public String phone;
    public String location;
    public String packageId;
    public String notes;
    public double computedPrice;
    public String adminComment;
}
