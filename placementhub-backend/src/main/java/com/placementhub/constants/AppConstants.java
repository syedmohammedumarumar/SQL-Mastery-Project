package com.placementhub.constants;

import com.placementhub.exception.BadRequestException;

public final class AppConstants {

    private AppConstants() {
        // Private constructor to prevent instantiation
    }

    public static final String DEFAULT_PAGE_NUMBER = "0";
    public static final String DEFAULT_PAGE_SIZE = "10";
    public static final int MAX_PAGE_SIZE = 50;

    public static final String DEFAULT_SORT_BY = "id";
    public static final String DEFAULT_SORT_DIRECTION = "asc";

    public static final String SYSTEM_USER = "SYSTEM";

    public static void validatePageNumberAndSize(int page, int size) {
        if (page < 0) {
            throw new BadRequestException("Page number cannot be less than zero.");
        }
        if (size > MAX_PAGE_SIZE) {
            throw new BadRequestException("Page size must not be greater than " + MAX_PAGE_SIZE);
        }
    }
}
