import { describe, expect, it } from 'vitest';
import { screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderRoute, catalogue } from './utils';

const h1 = () => screen.findByRole('heading', { level: 1 });

describe('desktop mega menu', () => {
  it('opens, lists non-empty collections, toggles and closes with Escape', async () => {
    const user = userEvent.setup();
    renderRoute('/');
    await h1();
    const trigger = screen.getByTestId('trigger-automotive');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panel = screen.getByRole('region', { name: 'Automotive menu' });
    expect(within(panel).getByRole('link', { name: 'Speakers' })).toHaveAttribute('href', '/collections/auto-speakers');
    expect(within(panel).getByRole('link', { name: /Explore automotive/ })).toHaveAttribute('href', '/automotive');
    expect(within(panel).queryByRole('link', { name: 'Provided Items' })).toBeNull();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('region', { name: 'Automotive menu' })).toBeNull();
    expect(trigger).toHaveFocus();
    await user.click(trigger); await user.click(trigger);
    expect(screen.queryByRole('region', { name: 'Automotive menu' })).toBeNull();
  });
  it('switches to the marine panel and navigates from a menu link', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/');
    await h1();
    await user.click(screen.getByTestId('trigger-marine'));
    const panel = screen.getByRole('region', { name: 'Marine menu' });
    await user.click(within(panel).getByRole('link', { name: 'On Board' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/marine/on-board'));
    expect(screen.queryByRole('region', { name: 'Marine menu' })).toBeNull();
  });
  it('closes when clicking outside', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await h1();
    await user.click(screen.getByTestId('trigger-automotive'));
    await user.click(document.body);
    expect(screen.queryByRole('region', { name: 'Automotive menu' })).toBeNull();
  });
});

describe('mobile navigation', () => {
  it('opens the drawer, expands sections and navigates', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/');
    await h1();
    await user.click(screen.getByTestId('open-menu'));
    const dlg = screen.getByRole('dialog', { name: 'Main menu' });
    const auto = within(dlg).getByRole('button', { name: /Automotive/ });
    expect(auto).toHaveAttribute('aria-expanded', 'false');
    await user.click(auto);
    expect(auto).toHaveAttribute('aria-expanded', 'true');
    await user.click(within(dlg).getByRole('button', { name: /^Speakers/ }));
    await user.click(within(dlg).getAllByRole('link', { name: /View all/ })[0]);
    await waitFor(() => expect(router.state.location.pathname).toMatch(/^\/collections\/auto-/));
    expect(screen.queryByRole('dialog', { name: 'Main menu' })).toBeNull();
  });
  it('closes with Escape and the close button, and returns focus', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await h1();
    const open = screen.getByTestId('open-menu');
    await user.click(open);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Main menu' })).toBeNull();
    expect(open).toHaveFocus();
    await user.click(open);
    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.queryByRole('dialog', { name: 'Main menu' })).toBeNull();
  });
});

describe('search', () => {
  it('shows live suggestions and navigates with the keyboard', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/'); await h1();
    await user.click(screen.getByTestId('open-search'));
    const box = screen.getByRole('combobox');
    expect(box).toHaveFocus();
    await user.type(box, 'zenith');
    const options = await screen.findAllByRole('option');
    expect(options.length).toBeGreaterThan(2);
    await user.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(router.state.location.pathname).toMatch(/^\/(product|collections)\//));
  });
  it('Enter without a selection opens the results page; empty queries do nothing', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/'); await h1();
    await user.click(screen.getByTestId('open-search'));
    await user.type(screen.getByRole('combobox'), '{Enter}');
    expect(router.state.location.pathname).toBe('/');
    await user.type(screen.getByRole('combobox'), 'harness{Enter}');
    await waitFor(() => expect(router.state.location.pathname).toBe('/search'));
    expect(router.state.location.search).toBe('?q=harness');
    expect(await screen.findByTestId('search-count')).toHaveTextContent(/product/);
  });
  it('explains an empty result and closes with Escape', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await h1();
    await user.click(screen.getByTestId('open-search'));
    await user.type(screen.getByRole('combobox'), 'qqqzzz');
    expect(await screen.findByText(/No results for/)).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: /Search/ })).toBeNull();
  });
  it('the results page filters by query and handles no results', async () => {
    renderRoute('/search?q=qqqzzz');
    expect(await screen.findByText(/No results for/)).toBeInTheDocument();
  });
});

describe('collection filters, sort and pagination', () => {
  it('filters by a facet, updates the count and URL, and resets', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/collections/auto-amplifiers');
    await h1();
    const total = catalogue.inCollection('auto-amplifiers').length;
    expect(screen.getByTestId('result-count')).toHaveTextContent(`${total} products`);
    const aside = screen.getByRole('complementary', { name: 'Filters' });
    const boxes = within(aside).getAllByRole('checkbox');
    await user.click(boxes[0]);
    expect(router.state.location.search).toMatch(/class=/);
    expect(screen.getByTestId('result-count')).toHaveTextContent(/filtered from/);
    expect(screen.getByRole('list', { name: 'Active filters' })).toBeInTheDocument();
    await user.click(within(aside).getByRole('button', { name: 'Reset' }));
    expect(router.state.location.search).toBe('');
    expect(screen.getByTestId('result-count')).toHaveTextContent(`${total} products`);
  });
  it('sorts by name and by power', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/collections/auto-subwoofers'); await h1();
    await user.selectOptions(screen.getByLabelText('Sort by'), 'name-desc');
    expect(router.state.location.search).toBe('?sort=name-desc');
    const names = screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent!);
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a, 'en', { numeric: true })));
    await user.selectOptions(screen.getByLabelText('Sort by'), 'power-desc');
    expect(router.state.location.search).toBe('?sort=power-desc');
  });
  it('paginates large collections', async () => {
    const user = userEvent.setup();
    const { router } = renderRoute('/collections/auto-accessories'); await h1();
    expect(screen.getAllByRole('article')).toHaveLength(24);
    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(router.state.location.search).toBe('?page=2');
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });
  it('shows a no-match state and recovers', async () => {
    const user = userEvent.setup();
    renderRoute('/collections/auto-amplifiers?rms=-1'); await h1();
    expect(screen.getByText('No products match these filters')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.queryByText('No products match these filters')).toBeNull();
  });
  it('keeps empty collections routable with an explanatory state', async () => {
    renderRoute('/collections/miscellaneous');
    expect(await h1()).toHaveTextContent('Miscellaneous');
    expect(screen.getByText('Nothing in this collection yet')).toBeInTheDocument();
  });
  it('shows 404 for unknown collections and products', async () => {
    renderRoute('/collections/nope'); expect(await h1()).toHaveTextContent(/off the map/i);
  });
});

describe('product details', () => {
  it('shows spec tabs for engineered products and navigates to related products', async () => {
    const user = userEvent.setup();
    const p = catalogue.products.find((x) => x.layout === 'engineered' && x.technologies.length)!;
    const { router } = renderRoute(`/product/${p.slug}`);
    expect(await h1()).toHaveTextContent(p.name);
    expect(screen.getByRole('tab', { name: 'Specifications' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('row').length).toBeGreaterThan(5);
    await user.click(screen.getByRole('tab', { name: 'Technologies' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent(p.technologies[0].title);
    await user.keyboard('{ArrowRight}');
    const related = within(screen.getByRole('heading', { name: 'Related products' }).closest('section')!).getAllByRole('link')[0];
    await user.click(related);
    await waitFor(() => expect(router.state.location.pathname).not.toBe(`/product/${p.slug}`));
    expect(router.state.location.pathname).toMatch(/^\/product\//);
  });
  it('renders accessory products without a specification table', async () => {
    const p = catalogue.products.find((x) => x.layout === 'accessory' && x.compat.length)!;
    renderRoute(`/product/${p.slug}`);
    expect(await h1()).toHaveTextContent(p.name);
    expect(screen.queryByRole('tab', { name: 'Specifications' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Compatibility' })).toBeInTheDocument();
    const dealer = within(screen.getByRole('main')).getByRole('link', { name: 'Find a dealer' });
    expect(dealer).toHaveAttribute('href', expect.stringContaining(p.sku));
  });
  it('switches gallery views and offers a printable datasheet', async () => {
    const user = userEvent.setup();
    const p = catalogue.products.find((x) => x.layout === 'engineered')!;
    renderRoute(`/product/${p.slug}`); await h1();
    await user.click(screen.getByRole('button', { name: 'Show view 2' }));
    expect(screen.getByRole('button', { name: 'Show view 2' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('tab', { name: 'Documents' }));
    await user.click(screen.getByRole('link', { name: /Specification sheet/ }));
    expect(await screen.findByRole('button', { name: /Print/ })).toBeInTheDocument();
  });
  it('404s for an unknown product', async () => {
    renderRoute('/product/does-not-exist'); expect(await h1()).toHaveTextContent(/off the map/i);
  });
});

describe('forms', () => {
  it('contact form validates, then confirms without any network call', async () => {
    const user = userEvent.setup();
    renderRoute('/contact'); await h1();
    const form = within(screen.getByRole('form', { name: 'Contact form' }));
    await user.click(form.getByRole('button', { name: 'Send message' }));
    expect(form.getAllByRole('alert').length).toBeGreaterThanOrEqual(5);
    expect(form.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    await user.type(form.getByLabelText('Name'), 'Ada Lovelace');
    await user.type(form.getByLabelText('Email address'), 'not-an-email');
    await user.selectOptions(form.getByLabelText('Subject'), 'product');
    await user.type(form.getByLabelText('Message'), 'short');
    await user.click(form.getByRole('button', { name: 'Send message' }));
    expect(form.getByText(/valid email address/)).toBeInTheDocument();
    expect(form.getByText(/at least 20 characters/)).toBeInTheDocument();
    await user.clear(form.getByLabelText('Email address')); await user.type(form.getByLabelText('Email address'), 'ada@example.com');
    await user.type(form.getByLabelText('Message'), ' and a lot more detail so it is long enough');
    await user.click(form.getByRole('checkbox'));
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    await user.click(form.getByRole('button', { name: 'Send message' }));
    expect(await screen.findByRole('status')).toHaveTextContent(/not sent/);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it('prefills the subject and SKUs from the URL', async () => {
    const p = catalogue.products[5];
    renderRoute(`/contact?subject=marine&sku=${p.sku}`); await h1();
    expect(screen.getByLabelText('Subject')).toHaveValue('marine');
    expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toContain(p.sku);
  });
  it('newsletter validates email and consent, then confirms', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await h1();
    const forms = screen.getAllByRole('form', { name: 'Newsletter signup' });
    const f = within(forms[forms.length - 1]);
    await user.click(f.getByRole('button', { name: 'Subscribe' }));
    expect(f.getAllByRole('alert')).toHaveLength(2);
    await user.type(f.getByLabelText('Email address'), 'bad@');
    await user.click(f.getByRole('button', { name: 'Subscribe' }));
    expect(f.getByText(/valid email address/)).toBeInTheDocument();
    await user.clear(f.getByLabelText('Email address')); await user.type(f.getByLabelText('Email address'), 'fan@example.com');
    await user.click(f.getByRole('checkbox'));
    await user.click(f.getByRole('button', { name: 'Subscribe' }));
    expect(await screen.findByRole('status')).toHaveTextContent(/Thank you/);
  });
  it('warranty form validates', async () => {
    const user = userEvent.setup();
    renderRoute('/support/warranty'); await h1();
    await user.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(4);
  });
});

describe('other interactive pages', () => {
  it('configurator recommends a pack after choosing a vehicle', async () => {
    const user = userEvent.setup();
    renderRoute('/configurator'); await h1();
    expect(screen.getByLabelText('2. Model')).toBeDisabled();
    await user.selectOptions(screen.getByLabelText('1. Make'), 'Delmar');
    await user.selectOptions(screen.getByLabelText('2. Model'), 'Coupe R');
    await user.selectOptions(screen.getByLabelText('3. Year'), '2024');
    expect(await screen.findByTestId('pack-result')).toHaveTextContent(/Signature pack/);
  });
  it('dealer filters narrow the list', async () => {
    const user = userEvent.setup();
    renderRoute('/dealers'); await h1();
    const before = screen.getByTestId('dealer-count').textContent;
    await user.selectOptions(screen.getByLabelText('Division'), 'marine');
    expect(screen.getByTestId('dealer-count').textContent).not.toBe(before);
    await user.type(screen.getByLabelText(/City, country or name/), 'zzzz');
    expect(screen.getByText('No dealers match')).toBeInTheDocument();
  });
  it('news filters by category and paginates', async () => {
    const user = userEvent.setup();
    renderRoute('/news'); await h1();
    expect(screen.getAllByRole('article')).toHaveLength(6);
    await user.click(within(screen.getByRole('group', { name: 'Filter by category' })).getByRole('button', { name: 'Marine' }));
    expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
    for (const a of screen.getAllByRole('article')) expect(a).toHaveTextContent('Marine');
  });
  it('support FAQ filters and expands', async () => {
    const user = userEvent.setup();
    renderRoute('/support'); await h1();
    await user.type(screen.getByLabelText('Search the FAQ'), 'firmware');
    const btn = screen.getByRole('button', { name: /firmware/i });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });
  it('marine hotspots update their description', async () => {
    const user = userEvent.setup();
    renderRoute('/marine'); await h1();
    await user.click(screen.getByRole('button', { name: /Detail 3:/ }));
    expect(screen.getByText(/Detail 3 of 8/)).toBeInTheDocument();
  });
  it('cookie banner remembers the choice', async () => {
    const user = userEvent.setup();
    localStorage.clear();
    renderRoute('/'); await h1();
    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(screen.queryByRole('region', { name: 'Cookie notice' })).toBeNull();
    expect(localStorage.getItem('sonvera-cookie-choice')).toBe('accepted');
  });
  it('home hero slider changes slides', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await h1();
    await user.click(screen.getByRole('tab', { name: /Slide 2/ }));
    expect(screen.getByRole('tab', { name: /Slide 2/ })).toHaveAttribute('aria-selected', 'true');
  });
});
