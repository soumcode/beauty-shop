<?php

namespace App\Services;

use App\Models\Order;
use RuntimeException;

class OrderReceiptPdf
{
    public function generate(Order $order): string
    {
        $lines = [
            'Date : '.$order->created_at?->format('d/m/Y'),
            'Client : '.$order->delivery_name,
            'Telephone : '.$order->delivery_phone,
            'Adresse : '.implode(', ', array_filter([
                $order->delivery_address,
                $order->delivery_quartier,
                $order->delivery_commune,
                $order->delivery_city,
            ])),
            'Paiement : '.$this->paymentMethodLabel($order->payment_method),
            'Statut du paiement : '.$this->paymentStatusLabel($order->payment_status),
            'Statut de la commande : '.$this->orderStatusLabel($order->status),
            '',
            'DETAIL DES PRODUITS',
        ];

        foreach ($order->items as $item) {
            $productName = $item->product?->name ?? 'Produit';
            $lines[] = sprintf(
                '%d x %s - %s FCFA = %s FCFA',
                $item->quantity,
                $productName,
                $this->formatAmount($item->unit_price),
                $this->formatAmount($item->total),
            );
        }

        $lines[] = '';
        $lines[] = 'Sous-total : '.$this->formatAmount($order->subtotal).' FCFA';

        if ((float) $order->discount_amount > 0) {
            $lines[] = 'Remise : - '.$this->formatAmount($order->discount_amount).' FCFA';
        }

        $lines[] = 'Livraison : '.$this->formatAmount($order->delivery_fee).' FCFA';
        $lines[] = 'TOTAL : '.$this->formatAmount($order->total).' FCFA';

        return $this->buildPdf($order, $lines);
    }

    /**
     * @param  list<string>  $lines
     */
    private function buildPdf(Order $order, array $lines): string
    {
        $wrappedLines = [];

        foreach ($lines as $line) {
            $encodedLine = $this->encodeText($line);
            $wrappedLines = array_merge(
                $wrappedLines,
                $encodedLine === '' ? [''] : explode("\n", wordwrap($encodedLine, 88, "\n", true)),
            );
        }

        $pages = array_chunk($wrappedLines, 48);
        $objects = [
            1 => '<< /Type /Catalog /Pages 2 0 R >>',
            3 => '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
        ];
        $pageReferences = [];
        $nextObjectId = 4;

        foreach ($pages as $pageIndex => $pageLines) {
            $contentObjectId = $nextObjectId++;
            $pageObjectId = $nextObjectId++;
            $pageReferences[] = $pageObjectId.' 0 R';

            $content = "BT\n/F1 15 Tf\n48 790 Td\n(".
                $this->escapePdfText($this->encodeText('Beauty Shop - Reçu de commande #'.$order->id)).
                ") Tj\n0 -28 Td\n/F1 10 Tf\n";

            foreach ($pageLines as $line) {
                $content .= '('.$this->escapePdfText($line).") Tj\n0 -14 Td\n";
            }

            $content .= "/F1 8 Tf\n0 -8 Td\n(".
                $this->escapePdfText($this->encodeText('Page '.($pageIndex + 1).' / '.count($pages))).
                ") Tj\nET";

            $objects[$contentObjectId] = '<< /Length '.strlen($content)." >>\nstream\n".$content."\nendstream";
            $objects[$pageObjectId] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] '.
                '/Resources << /Font << /F1 3 0 R >> >> /Contents '.$contentObjectId.' 0 R >>';
        }

        $objects[2] = '<< /Type /Pages /Kids ['.implode(' ', $pageReferences).'] /Count '.count($pages).' >>';
        ksort($objects);

        $pdf = "%PDF-1.4\n";
        $offsets = [0];

        foreach ($objects as $objectId => $object) {
            $offsets[$objectId] = strlen($pdf);
            $pdf .= $objectId." 0 obj\n".$object."\nendobj\n";
        }

        $crossReferenceOffset = strlen($pdf);
        $pdf .= "xref\n0 ".(count($objects) + 1)."\n0000000000 65535 f \n";

        for ($objectId = 1; $objectId <= count($objects); $objectId++) {
            $pdf .= sprintf("%010d 00000 n \n", $offsets[$objectId]);
        }

        return $pdf.
            'trailer << /Size '.(count($objects) + 1)." /Root 1 0 R >>\n".
            "startxref\n".$crossReferenceOffset."\n%%EOF";
    }

    private function encodeText(string $text): string
    {
        $encodedText = iconv('UTF-8', 'Windows-1252//TRANSLIT', $text);

        if ($encodedText === false) {
            throw new RuntimeException('Impossible d’encoder le texte du reçu PDF.');
        }

        $safeText = preg_replace('/[\x00-\x1F\x7F]/', ' ', $encodedText);

        if ($safeText === null) {
            throw new RuntimeException('Impossible de nettoyer le texte du reçu PDF.');
        }

        return $safeText;
    }

    private function escapePdfText(string $text): string
    {
        return str_replace(['\\', '(', ')'], ['\\\\', '\\(', '\\)'], $text);
    }

    private function formatAmount(float|int|string|null $amount): string
    {
        return number_format((float) $amount, 0, ',', ' ');
    }

    private function paymentMethodLabel(?string $method): string
    {
        return match ($method) {
            'cash_on_delivery' => 'Paiement a la livraison',
            'online' => 'Paiement en ligne',
            default => $method ?? 'Non renseigne',
        };
    }

    private function paymentStatusLabel(?string $status): string
    {
        return match ($status) {
            'pending' => 'En attente',
            'paid' => 'Paye',
            'failed' => 'Echec',
            default => $status ?? 'Non renseigne',
        };
    }

    private function orderStatusLabel(?string $status): string
    {
        return match ($status) {
            'pending' => 'En attente',
            'confirmed' => 'Confirmee',
            'preparing' => 'En preparation',
            'ready' => 'Prete',
            'assigned' => 'Livreur affecte',
            'out_for_delivery' => 'En cours de livraison',
            'delivered' => 'Livree',
            'cancelled' => 'Annulee',
            default => $status ?? 'Non renseigne',
        };
    }
}
