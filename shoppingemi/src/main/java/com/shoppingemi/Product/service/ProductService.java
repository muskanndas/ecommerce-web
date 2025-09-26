package com.shoppingemi.Product.service;



import com.shoppingemi.Product.dto.ProductRequestDTO;
import com.shoppingemi.Product.dto.ProductResponseDTO;

import java.util.List;

public interface ProductService {
    ProductResponseDTO createProduct(ProductRequestDTO request);
    List<ProductResponseDTO> getAllProducts();
    ProductResponseDTO getProductById(Long id);
    ProductResponseDTO updateProduct(Long id, ProductRequestDTO request);
    String deleteProduct(Long id);
}
