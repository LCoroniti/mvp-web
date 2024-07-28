import {MenuItem, Select} from "@mui/material";
import React from "react";

interface SelectCategoryProps {
    selectedIndex: number;
    categories: string[];
    onCategoryChange: (index: number) => void;
}

const SelectCategory: React.FC<SelectCategoryProps> = ({selectedIndex, categories, onCategoryChange}) => {
    return (
        <Select
            value={selectedIndex + ""}
            onChange={(event) => onCategoryChange(+event.target.value)}
            fullWidth
            style={{ marginBottom: '16px' }}
        >
            {categories.map((category, index) => (
                <MenuItem value={index}>{category}</MenuItem>
            ))}
        </Select>
    );
};

export default SelectCategory;