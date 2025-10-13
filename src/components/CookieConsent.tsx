// components/CookieConsent.tsx
import { useState, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, Typography, Box
} from "@mui/material";
import { getCookie, setCookie } from "../utils/cookies";

const generateVoterToken = () =>
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

interface CookieConsentProps {
    forceOpen?: boolean;
    onClose?: () => void;
    onAccept?: (token: string) => void;
}

export default function CookieConsent({ forceOpen, onClose, onAccept }: CookieConsentProps) {
    const [open, setOpen] = useState(forceOpen || false);

    useEffect(() => {
        if (forceOpen) setOpen(true);
    }, [forceOpen]);

    const handleConsent = (consent: boolean) => {
        if (consent) {
            const newToken = generateVoterToken();
            setCookie("voterToken", newToken, 365);
            onAccept?.(newToken);
        }
        setOpen(false);
        onClose?.();
    };

    return (
        <Dialog
            open={open}
            onClose={(_, reason) => { if (reason === "backdropClick") return; }}
            disableEscapeKeyDown
            PaperProps={{ sx: { borderRadius: 3, p: 2, maxWidth: 400 } }}
        >
            <DialogTitle>Cookie-Einstellungen</DialogTitle>
            <DialogContent dividers>
                <Typography>
                    Hinweis: Wir verwenden ein technisches Cookie, um Ihnen die Teilnahme am Voting zu ermöglichen.
                    Ohne dieses Cookie können Sie nicht abstimmen.
                </Typography>
            </DialogContent>
            <DialogActions>
                <Box sx={{ display: "flex", gap: 1, ml: "auto" }}>
                    <Button variant="outlined" onClick={() => handleConsent(false)}>Ablehnen</Button>
                    <Button variant="contained" onClick={() => handleConsent(true)}>Akzeptieren</Button>
                </Box>
            </DialogActions>
        </Dialog>
    );
}
