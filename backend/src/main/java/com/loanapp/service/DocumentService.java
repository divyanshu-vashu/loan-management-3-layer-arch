package com.loanapp.service;

import com.loanapp.model.Document;
import com.loanapp.model.LoanApplication;
import com.loanapp.repository.DocumentRepository;
import com.loanapp.repository.LoanApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class DocumentService {
    
    @Autowired
    private DocumentRepository documentRepository;
    
    @Autowired
    private LoanApplicationRepository loanApplicationRepository;
    
    private final String uploadDir = "uploads/documents/";
    
    public Document uploadDocument(Long applicationId, String documentType, MultipartFile file) throws IOException {
        LoanApplication loanApplication = loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        // Create upload directory if it doesn't exist
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        // Generate unique filename
        String originalFilename = file.getOriginalFilename();
        String fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
        
        // Save file to disk
        Path filePath = uploadPath.resolve(uniqueFilename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        
        // Create document record
        Document document = new Document();
        document.setLoanApplication(loanApplication);
        document.setDocumentType(documentType);
        document.setOriginalFilename(originalFilename);
        document.setFilePath(filePath.toString());
        document.setFileSize(String.valueOf(file.getSize()));
        document.setContentType(file.getContentType());
        
        return documentRepository.save(document);
    }
    
    public List<Document> getDocumentsByApplication(Long applicationId) {
        return documentRepository.findByApplicationIdOrderByUploadedAtDesc(applicationId);
    }
    
    public Document getDocumentById(Long documentId) {
        return documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
    }
    
    public void deleteDocument(Long documentId) throws IOException {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
        
        // Delete file from disk
        Path filePath = Paths.get(document.getFilePath());
        if (Files.exists(filePath)) {
            Files.delete(filePath);
        }
        
        // Delete record from database
        documentRepository.delete(document);
    }
    
    public Document verifyDocument(Long documentId, Boolean isVerified, String verificationNotes) {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
        
        document.setIsVerified(isVerified);
        document.setVerificationNotes(verificationNotes);
        
        return documentRepository.save(document);
    }
    
    public byte[] getDocumentContent(Long documentId) throws IOException {
        Document document = documentRepository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
        
        Path filePath = Paths.get(document.getFilePath());
        if (!Files.exists(filePath)) {
            throw new RuntimeException("Document file not found on disk");
        }
        
        return Files.readAllBytes(filePath);
    }
}
