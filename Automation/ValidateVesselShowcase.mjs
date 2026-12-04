/*============================================================================================================================================
                                                        VALIDATEVESSELSHOWCASE.MJS
============================================================================================================================================*/
// 🧩 Headless Chromium WebGL 2 visual proof and integrity verification across all four lofted maritime vessels and fleet formation.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';

const RepoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BrowserRoot = path.join(RepoRoot, 'Build/VesselBrowser');
const { chromium: BrowserLaunch } = await import(pathToFileURL(path.join(BrowserRoot, 'node_modules/playwright/index.mjs')));
const { default: Chromium } = await import(pathToFileURL(path.join(BrowserRoot, 'node_modules/@sparticuz/chromium/build/index.js')));

const LibraryRoot = path.join(BrowserRoot, 'ChromiumLibraries');
if (!fs.existsSync(path.join(LibraryRoot, 'lib/libnspr4.so')))
{
    fs.mkdirSync(LibraryRoot, { recursive: true });
    const CompressedPath = path.join(BrowserRoot, 'node_modules/@sparticuz/chromium/bin/al2023.tar.br');
    const TarPath = path.join(BrowserRoot, 'ChromiumLibraries.tar');
    fs.writeFileSync(TarPath, brotliDecompressSync(fs.readFileSync(CompressedPath)));
    execFileSync('tar', ['-xf', TarPath, '-C', LibraryRoot]);
}

const OutputDir = path.join(RepoRoot, 'Exhibits/Images/VesselShowcase');
fs.mkdirSync(OutputDir, { recursive: true });

const ServerUrl = process.env.VESSEL_URL || 'http://127.0.0.1:8081/VesselShowcase.html';

async function Main()
{
    const Browser = await BrowserLaunch.launch({
        executablePath: await Chromium.executablePath(),
        headless: true,
        env: { ...process.env, LD_LIBRARY_PATH: `${path.join(LibraryRoot, 'lib')}:${process.env.LD_LIBRARY_PATH || ''}` },
        args: [
            ...Chromium.args.filter(Arg => !['--disable-web-security', '--allow-running-insecure-content', '--disable-site-isolation-trials'].includes(Arg)),
            '--use-gl=angle',
            '--use-angle=swiftshader',
            '--enable-unsafe-swiftshader',
            '--ignore-gpu-blocklist'
        ]
    });

    const Page = await Browser.newPage({ viewport: { width: 1280, height: 720 } });
    const Errors = [];
    Page.on('pageerror', Err => { console.error('PAGEERROR:', Err.message); Errors.push(`PageError: ${Err.message}`); });
    Page.on('console', Msg =>
    {
        if (Msg.type() === 'error') { console.error('CONSOLE:', Msg.text()); Errors.push(`ConsoleError: ${Msg.text()}`); }
    });

    await Page.goto(ServerUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await Page.waitForFunction(() => Boolean(window.__VesselShowcase), { timeout: 20000 });

    const Summary = await Page.evaluate(() => window.__VesselShowcase.InspectSummary());
    console.log('Vessel Geometry Summary:', JSON.stringify(Summary.Vessels, null, 2));

    const Captures = [
        { File: '01_Frigate_Hero.png', Mode: 'Frigate', Shot: 'Hero', Atmo: 'GoldenHour', Sea: 0.34 },
        { File: '02_Frigate_Detail.png', Mode: 'Frigate', Shot: 'Detail', Atmo: 'GoldenHour', Sea: 0.30 },
        { File: '03_OceanLiner_Hero.png', Mode: 'OceanLiner', Shot: 'Hero', Atmo: 'GoldenHour', Sea: 0.32 },
        { File: '04_OceanLiner_Detail.png', Mode: 'OceanLiner', Shot: 'Detail', Atmo: 'AtlanticNoon', Sea: 0.28 },
        { File: '05_PolarResearch_Hero.png', Mode: 'PolarVessel', Shot: 'Hero', Atmo: 'AtlanticNoon', Sea: 0.36 },
        { File: '06_PolarResearch_SternDetail.png', Mode: 'PolarVessel', Shot: 'Stern', Atmo: 'AtlanticNoon', Sea: 0.30 },
        { File: '07_PolarResearch_BowLow.png', Mode: 'PolarVessel', Shot: 'BowLow', Atmo: 'StormSquall', Sea: 0.42 },
        { File: '08_StealthFrigate_Hero.png', Mode: 'StealthFrigate', Shot: 'Hero', Atmo: 'StormSquall', Sea: 0.40 },
        { File: '09_StealthFrigate_Detail.png', Mode: 'StealthFrigate', Shot: 'Detail', Atmo: 'AtlanticNoon', Sea: 0.28 },
        { File: '10_StealthFrigate_SternHeli.png', Mode: 'StealthFrigate', Shot: 'Stern', Atmo: 'AtlanticNoon', Sea: 0.28 },
        { File: '11_OceanLiner_BowLow.png', Mode: 'OceanLiner', Shot: 'BowLow', Atmo: 'AtlanticNoon', Sea: 0.30 },
        { File: '12_FleetFormation_All4.png', Mode: 'Fleet', Shot: 'Hero', Atmo: 'GoldenHour', Sea: 0.32 }
    ];

    await Page.evaluate(() => window.__VesselShowcase.ToggleRenderLoop(false));

    for (const Cap of Captures)
    {
        await Page.evaluate(({ Mode, Shot, Atmo, Sea }) =>
        {
            window.__VesselShowcase.SelectAtmosphere(Atmo);
            window.__VesselShowcase.AssignSeaState(Sea);
            window.__VesselShowcase.SelectVesselMode(Mode);
            window.__VesselShowcase.ApplyCameraPreset(Shot);
            window.__VesselShowcase.RenderOnce();
        }, Cap);
        await Page.waitForTimeout(120);
        const OutPath = path.join(OutputDir, Cap.File);
        await Page.screenshot({ path: OutPath, animations: 'disabled', timeout: 60000 });
        console.log(`Captured ${Cap.File}`);
    }

    const ObjLines = await Page.evaluate(() =>
    {
        window.__VesselShowcase.SelectVesselMode('PolarVessel');
        const Text = window.__VesselShowcase.SerializeActiveObj();
        return { Bytes: Text.length, Vertices: (Text.match(/^v /gm) || []).length, Faces: (Text.match(/^f /gm) || []).length };
    });
    console.log('OBJ Export Verification (RV Borealis):', JSON.stringify(ObjLines));

    await Browser.close();

    if (Errors.length > 0)
    {
        console.error('BROWSER ERRORS DETECTED:\n' + Errors.join('\n'));
        process.exit(1);
    }
    if (ObjLines.Vertices < 5000 || ObjLines.Faces < 5000)
    {
        console.error('OBJ Export triangle count unexpectedly low!');
        process.exit(1);
    }
    console.log('ALL CHECKS PASSED (0 errors).');
}

Main().catch(Err =>
{
    console.error(Err);
    process.exit(1);
});
