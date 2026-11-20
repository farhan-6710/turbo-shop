-- Reuses set_updated_at() from 0001 for the catalogue tables.
CREATE TRIGGER makes_set_updated_at BEFORE UPDATE ON "makes" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
--> statement-breakpoint
CREATE TRIGGER products_set_updated_at BEFORE UPDATE ON "products" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
--> statement-breakpoint
CREATE TRIGGER product_prices_set_updated_at BEFORE UPDATE ON "product_prices" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
