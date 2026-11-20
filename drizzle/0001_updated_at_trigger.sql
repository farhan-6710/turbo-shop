-- Keeps updated_at current on every UPDATE of an app table.
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER cart_items_set_updated_at BEFORE UPDATE ON "cart_items" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
--> statement-breakpoint
CREATE TRIGGER enquiries_set_updated_at BEFORE UPDATE ON "enquiries" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
