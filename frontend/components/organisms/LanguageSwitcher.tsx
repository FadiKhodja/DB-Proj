"use client";
import { useLocale } from "next-intl";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import GlobeIcon from "@mui/icons-material/Public";
import { useState } from "react";
import { useT } from "@/hooks/useLocale";

const languages = [
  { code: "ar", name: "العربية", nativeName: "العربية", flag: "🇩🇿" },
  { code: "fr", name: "Français", nativeName: "Français", flag: "🇫🇷" },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useT();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleChangeLanguage = (newLocale: "ar" | "fr") => {
    if (newLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
    const url = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
    router.push(url);
    router.refresh();
    setAnchorEl(null);
  };

  const currentLang = languages.find((l) => l.code === locale) ?? languages[0];

  return (
    <div>
      <Button
        variant="outlined"
        size="small"
        startIcon={<GlobeIcon fontSize="small" />}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          borderColor: "#dcdad3",
          color: "text.secondary",
          "&:hover": {
            borderColor: "#6f331a",
            backgroundColor: "#fffcf8",
          },
        }}
      >
        {currentLang.flag} {currentLang.nativeName}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            selected={lang.code === locale}
            onClick={() => handleChangeLanguage(lang.code as "ar" | "fr")}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>{lang.flag}</ListItemIcon>
            <ListItemText primary={lang.nativeName} secondary={lang.name} />
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}