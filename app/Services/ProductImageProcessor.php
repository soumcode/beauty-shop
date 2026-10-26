<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class ProductImageProcessor
{
    public function storeAsWebp(UploadedFile $image): string
    {
        if (! function_exists('imagewebp') || ! function_exists('imagecreatefromstring')) {
            throw new RuntimeException('Le traitement WebP nécessite GD avec le support WebP.');
        }

        $contents = file_get_contents($image->getRealPath());
        $source = $contents === false ? false : imagecreatefromstring($contents);

        if ($source === false) {
            throw new RuntimeException('Impossible de lire l’image envoyée.');
        }

        $temporaryPath = tempnam(sys_get_temp_dir(), 'beauty-shop-image-');

        if ($temporaryPath === false) {
            imagedestroy($source);

            throw new RuntimeException('Impossible de préparer la conversion de l’image.');
        }

        $resized = null;

        try {
            $sourceWidth = imagesx($source);
            $sourceHeight = imagesy($source);
            $scale = min(1, 1600 / max($sourceWidth, $sourceHeight));
            $targetWidth = max(1, (int) round($sourceWidth * $scale));
            $targetHeight = max(1, (int) round($sourceHeight * $scale));

            $resized = imagecreatetruecolor($targetWidth, $targetHeight);

            if ($resized === false) {
                throw new RuntimeException('Impossible de redimensionner l’image envoyée.');
            }

            imagealphablending($resized, false);
            imagesavealpha($resized, true);

            if (! imagecopyresampled(
                $resized,
                $source,
                0,
                0,
                0,
                0,
                $targetWidth,
                $targetHeight,
                $sourceWidth,
                $sourceHeight,
            )) {
                throw new RuntimeException('Impossible de redimensionner l’image envoyée.');
            }

            if (! imagewebp($resized, $temporaryPath, 82)) {
                throw new RuntimeException('Impossible de convertir l’image au format WebP.');
            }

            $path = 'products/'.Str::uuid().'.webp';
            $stream = fopen($temporaryPath, 'rb');

            if ($stream === false) {
                throw new RuntimeException('Impossible de lire l’image convertie.');
            }

            try {
                if (! Storage::disk('public')->put($path, $stream)) {
                    throw new RuntimeException('Impossible d’enregistrer l’image convertie.');
                }
            } finally {
                fclose($stream);
            }

            return $path;
        } finally {
            imagedestroy($source);

            if ($resized instanceof \GdImage) {
                imagedestroy($resized);
            }

            unlink($temporaryPath);
        }
    }
}
