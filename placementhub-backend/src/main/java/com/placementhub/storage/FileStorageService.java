package com.placementhub.storage;

import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

public interface FileStorageService {

    Map<String, String> uploadResume(MultipartFile file, String usn);

    void deleteFile(String publicId);
}
