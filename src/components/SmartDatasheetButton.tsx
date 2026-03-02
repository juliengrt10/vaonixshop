import React, { useState, useEffect } from 'react';
import { FileText, Mail, Loader2 } from 'lucide-react';

// Fonction utilitaire pour vérifier l'existence du fichier
const checkFile = async (sku: string) => {
    const url = `https://cdn.shopify.com/s/files/1/0737/6833/7703/files/datasheet-${sku.trim()}.pdf`;
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
};

export const SmartDatasheetButton = ({ sku }: { sku: string }) => {
    const [exists, setExists] = useState<boolean | null>(null);

    useEffect(() => {
        setExists(null);
        if (sku) {
            checkFile(sku).then(setExists);
        }
    }, [sku]);

    if (exists === null) return <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />;

    if (exists) {
        const url = `https://cdn.shopify.com/s/files/1/0737/6833/7703/files/datasheet-${sku.trim()}.pdf`;
        return (
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand hover:text-brand-700 font-medium bg-brand/5 px-3 py-1.5 rounded-md border border-brand/20 transition-all"
            >
                <FileText className="w-4 h-4" />
                <span>Télécharger Datasheet</span>
            </a>
        );
    }

    // Si pas de datasheet, bouton contact support
    const mailtoLink = `mailto:support@infractive.fr?subject=Demande de datasheet - ${sku}&body=Bonjour, je souhaiterais recevoir la fiche technique pour la référence : ${sku}.`;

    return (
        <a
            href={mailtoLink}
            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium bg-amber-50 px-3 py-1.5 rounded-md border border-amber-200 transition-all"
        >
            <Mail className="w-4 h-4" />
            <span className="text-xs lg:text-sm">Demander la datasheet (support@infractive.fr)</span>
        </a>
    );
};