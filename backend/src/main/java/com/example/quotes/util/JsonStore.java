package com.example.quotes.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.File;
import java.util.*;

public class JsonStore<T> {
    private final ObjectMapper mapper = new ObjectMapper();
    private final File file;
    private final Class<T[]> clazz;

    public JsonStore(String path, Class<T[]> clazz) {
        this.file = new File(path);
        this.clazz = clazz;
    }

    public synchronized List<T> readAll() {
        try {
            if (!file.exists())
                return new ArrayList<>();
            return new ArrayList<>(Arrays.asList(mapper.readValue(file, clazz)));
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public synchronized void writeAll(List<T> data) {
        try {
            mapper.writerWithDefaultPrettyPrinter().writeValue(file, data);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
