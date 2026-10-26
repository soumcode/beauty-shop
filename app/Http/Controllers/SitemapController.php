<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $staticUrls = [
            route('home'),
            route('products.index'),
            route('contact'),
        ];
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'.
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        foreach ($staticUrls as $url) {
            $xml .= '<url><loc>'.$this->escapeXml($url).'</loc></url>';
        }

        foreach (Product::query()
            ->where('status', 'active')
            ->where('stock', '>', 0)
            ->select(['slug', 'updated_at'])
            ->cursor() as $product) {
            $xml .= '<url><loc>'.$this->escapeXml(route('products.show', $product->slug)).'</loc>'.
                '<lastmod>'.$product->updated_at->toAtomString().'</lastmod></url>';
        }

        $xml .= '</urlset>';

        return response($xml, 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300',
        ]);
    }

    public function robots(): Response
    {
        return response(
            "User-agent: *\nAllow: /\nSitemap: ".rtrim(config('app.url'), '/')."/sitemap.xml\n",
            200,
            [
                'Content-Type' => 'text/plain; charset=UTF-8',
                'Cache-Control' => 'public, max-age=3600',
            ],
        );
    }

    private function escapeXml(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
