package com.placementhub.utils;

import com.placementhub.constants.AppConstants;
import com.placementhub.exception.BadRequestException;

public final class AppUtils {

    private AppUtils() {
        // Private constructor to prevent instantiation
    }

    public static void validatePageNumberAndSize(int page, int size) {
        if (page < 0) {
            throw new BadRequestException("Page number cannot be less than zero.");
        }

        if (size <= 0) {
            throw new BadRequestException("Page size must be greater than zero.");
        }

        if (size > AppConstants.MAX_PAGE_SIZE) {
            throw new BadRequestException("Page size cannot be greater than " + AppConstants.MAX_PAGE_SIZE);
        }
    }
}
