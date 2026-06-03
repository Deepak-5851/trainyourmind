// backend/src/main/java/com/trainyourmind/dto/QuestionOptionDTO.java

package com.trainyourmind.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonInclude;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class QuestionOptionDTO {
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getOptionText() {
        return optionText;
    }

    public void setOptionText(String optionText) {
        this.optionText = optionText;
    }

    public Boolean getIsCorrect() {
        return isCorrect;
    }

    public void setIsCorrect(Boolean correct) {
        isCorrect = correct;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getOptionLabel() {
        return optionLabel;
    }

    public void setOptionLabel(String optionLabel) {
        this.optionLabel = optionLabel;
    }

    public Long getSelectionCount() {
        return selectionCount;
    }

    public void setSelectionCount(Long selectionCount) {
        this.selectionCount = selectionCount;
    }

    public Double getSelectionPercentage() {
        return selectionPercentage;
    }

    public void setSelectionPercentage(Double selectionPercentage) {
        this.selectionPercentage = selectionPercentage;
    }

    public Boolean getSelected() {
        return isSelected;
    }

    public void setSelected(Boolean selected) {
        isSelected = selected;
    }

    private Long id;
    private String optionText;
    private Boolean isCorrect;
    private Integer displayOrder;
    private String optionLabel; // A, B, C, D etc. for display

    // Statistics fields (only included when needed)
    private Long selectionCount;
    private Double selectionPercentage;
    private Boolean isSelected; // For user answers

    // Helper method to set option label based on display order
    public void setOptionLabelFromOrder() {
        if (displayOrder != null) {
            char label = (char) ('A' + displayOrder - 1);
            this.optionLabel = String.valueOf(label);
        }
    }

    // Static factory method to create from entity
    public static QuestionOptionDTO fromEntity(com.trainyourmind.model.QuestionOption option) {
        if (option == null) return null;

        QuestionOptionDTO dto = new QuestionOptionDTO();
        dto.setId(option.getId());
        dto.setOptionText(option.getOptionText());
        dto.setIsCorrect(option.getIsCorrect());
        dto.setDisplayOrder(option.getDisplayOrder());
        dto.setOptionLabelFromOrder();

        return dto;
    }

    // For creating DTO without exposing correct answer
    public static QuestionOptionDTO fromEntityWithoutAnswer(com.trainyourmind.model.QuestionOption option) {
        QuestionOptionDTO dto = fromEntity(option);
        if (dto != null) {
            dto.setIsCorrect(null); // Hide correct answer
        }
        return dto;
    }

    // Builder pattern
    public static class Builder {
        private QuestionOptionDTO dto = new QuestionOptionDTO();

        public Builder id(Long id) { dto.setId(id); return this; }
        public Builder optionText(String optionText) { dto.setOptionText(optionText); return this; }
        public Builder isCorrect(Boolean isCorrect) { dto.setIsCorrect(isCorrect); return this; }
        public Builder displayOrder(Integer displayOrder) {
            dto.setDisplayOrder(displayOrder);
            dto.setOptionLabelFromOrder();
            return this;
        }
        public Builder selectionCount(Long selectionCount) { dto.setSelectionCount(selectionCount); return this; }
        public Builder selectionPercentage(Double selectionPercentage) { dto.setSelectionPercentage(selectionPercentage); return this; }

        public QuestionOptionDTO build() {
            return dto;
        }
    }
}