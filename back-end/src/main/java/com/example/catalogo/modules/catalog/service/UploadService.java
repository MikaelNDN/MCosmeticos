package com.example.catalogo.modules.catalog.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class UploadService {

    private static final long MAX_FILE_SIZE_BYTES = 5L * 1024 * 1024;

    private final Cloudinary cloudinary;

    public UploadService(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    public String fazerUploadImagem(MultipartFile arquivo) {
        if (arquivo == null || arquivo.isEmpty()) {
            throw new IllegalArgumentException("Selecione uma imagem para fazer upload.");
        }

        String contentType = arquivo.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("O arquivo enviado deve ser uma imagem válida.");
        }

        if (arquivo.getSize() > MAX_FILE_SIZE_BYTES) {
            throw new IllegalArgumentException("A imagem deve ter no máximo 5MB.");
        }

        try {
            Map<?, ?> uploadResult = cloudinary.uploader().upload(
                    arquivo.getBytes(),
                    ObjectUtils.asMap("resource_type", "image")
            );

            Object secureUrl = uploadResult.get("secure_url");
            if (secureUrl == null) {
                throw new IllegalStateException("Cloudinary não retornou a URL da imagem.");
            }

            return secureUrl.toString();
        } catch (IOException e) {
            throw new RuntimeException("Erro ao fazer upload da imagem para o Cloudinary", e);
        }
    }
}