import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../src/App.jsx';
import { clearBrowserStorage, makeSeed } from './fixtures.js';

describe('static SPA entry route', () => {
  beforeEach(() => {
    clearBrowserStorage();
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(makeSeed()), { status: 200 })));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('loads the public landing page and independent-simulator notice', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: /latihan lebih terarah/i })).toBeInTheDocument();
    expect(screen.getAllByText(/bukan aplikasi resmi BKN/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /mulai simulasi/i })).toHaveAttribute('href', '#/register');
  });

  it('signs into a demo account and blocks study pages during an active attempt', async () => {
    window.location.hash = '#/login';
    render(<App />);
    fireEvent.change(await screen.findByLabelText('Email demo'), { target: { value: 'uji@cat.local' } });
    fireEvent.change(screen.getByPlaceholderText('Tidak diverifikasi'), { target: { value: 'demo-only' } });
    fireEvent.click(screen.getByRole('button', { name: 'Masuk' }));
    expect(await screen.findByRole('heading', { name: /selamat datang, peserta uji/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /mulai simulasi/i }));
    expect(await screen.findByText(/simulasi berlangsung/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Bank soal' }));
    expect(await screen.findByText(/selesaikan atau lanjutkan sesi aktif/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /lanjutkan simulasi/i })).toBeInTheDocument();
  });
});
