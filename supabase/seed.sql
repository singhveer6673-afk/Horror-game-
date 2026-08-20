insert into categories(name,slug) values ('Electronics','electronics'),('Fashion','fashion'),('Home & Kitchen','home-kitchen'),('Beauty','beauty'),('Gadgets','gadgets'),('Accessories','accessories'),('Trending','trending') on conflict do nothing;
-- Demo storefront products are marked by tags/source and can be replaced with CJ-imported catalog rows.
