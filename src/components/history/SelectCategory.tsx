import {MenuItem, Select} from "@mui/material";
import React from "react";

interface SelectCategoryProps {
    selectedIndex: number;
    categories: string[];
    onCategoryChange: (index: number) => void;
}

const SelectCategory: React.FC<SelectCategoryProps> = ({ selectedIndex, categories, onCategoryChange }) => {
    return (
        <Select
            value={selectedIndex.toString()}
            onChange={(event) => onCategoryChange(parseInt(event.target.value as string))}
            fullWidth
        >
            {categories.map((category, index) => (
                <MenuItem key={index} value={index}>
                    {category}
                </MenuItem>
            ))}
        </Select>
    );
};

export default SelectCategory;