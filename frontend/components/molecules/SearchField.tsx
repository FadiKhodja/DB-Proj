"use client";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import { useT } from "@/hooks/useLocale";

interface SearchFieldProps {
  placeholder?: string;
  onChange?: (value: string) => void;
  value?: string;
  sx?: object;
}

export default function SearchField({ placeholder, onChange, value, sx }: SearchFieldProps) {
  const { t } = useT();

  return (
    <TextField
      placeholder={placeholder ?? t("searchPlaceholder")}
      size="small"
      sx={{ minWidth: 280, ...sx }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: "#53433d" }} />
          </InputAdornment>
        ),
      }}
      onChange={(e) => onChange?.(e.target.value)}
      value={value}
    />
  );
}