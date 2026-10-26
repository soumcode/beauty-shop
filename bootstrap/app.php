<?php

use App\Http\Middleware\AdminMiddleware;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\LivreurMiddleware;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(
            at: '*',
            headers: Request::HEADER_X_FORWARDED_PROTO,
        );

        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'admin' => AdminMiddleware::class,
            'livreur' => LivreurMiddleware::class,
        ]);

        $middleware->validateCsrfTokens(
            except: [
                '/',
                'webhook/geniuspay',
                'webhooks/geniuspay',
            ]
        );
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->respond(function (Request $request, Throwable $e) {
            if ($request->expectsJson()) {
                return null;
            }

            $code = match (true) {
                $e instanceof \Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException => '403',
                $e instanceof \Symfony\Component\HttpKernel\Exception\NotFoundHttpException => '404',
                $e instanceof \Illuminate\Session\TokenMismatchException => '419',
                default => '500',
            };

            return app(\App\Http\Controllers\ErrorController::class)->show($request, $code);
        });
    })
    ->create();
