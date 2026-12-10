# Supabase database discovery report

Generated: 2026-12-09T06:35:53.454Z

## Safety and scope

- TLS certificate verification is enabled.
- All database queries run in separate `REPEATABLE READ READ ONLY` transactions with a statement timeout.
- No application row contents, emails, password hashes, auth identities, or storage object names are exported.
- Public table row counts use PostgreSQL planner estimates (`pg_class.reltuples`) to avoid full table scans.
- String literals in SQL metadata are redacted; function bodies are not emitted.

## Postgres version and database size

- PostgreSQL version: 17.6
- Database size: 71 MB
## Extensions

| Extension | Version | Schema | Description |
| --- | --- | --- | --- |
| pg_cron | 1.6.4 | pg_catalog | Job scheduler for PostgreSQL |
| pg_graphql | 1.5.11 | graphql | pg_graphql: GraphQL support |
| pg_stat_statements | 1.11 | extensions | track planning and execution statistics of all SQL statements executed |
| pg_trgm | 1.6 | public | text similarity measurement and index searching based on trigrams |
| pgcrypto | 1.3 | extensions | cryptographic functions |
| plpgsql | 1.0 | pg_catalog | PL/pgSQL procedural language |
| supabase_vault | 0.3.1 | vault | Supabase Vault Extension |
| uuid-ossp | 1.1 | extensions | generate universally unique identifiers (UUIDs) |

## Public tables and RLS status

| Table | Estimated rows | Total size | RLS enabled | RLS forced |
| --- | --- | --- | --- | --- |
| accepted_offers | 5 | 120 kB | true | false |
| admin_audit_logs | unknown | 48 kB | true | false |
| admins | unknown | 112 kB | true | false |
| agreement_acceptances | unknown | 64 kB | true | false |
| agreement_templates | unknown | 48 kB | true | false |
| agreement_versions | unknown | 64 kB | true | false |
| blog_posts | unknown | 168 kB | true | false |
| brand_approval_requests | unknown | 24 kB | true | false |
| buyer_addresses | unknown | 80 kB | true | false |
| buyer_cart_items | unknown | 80 kB | true | false |
| buyer_deal_requests | unknown | 80 kB | true | false |
| buyer_engagement_items | unknown | 80 kB | true | false |
| [long value redacted] | unknown | 32 kB | true | false |
| buyer_product_requests | 2 | 96 kB | true | false |
| buyer_stats | 0 | 16 kB | true | false |
| buyer_support_messages | 3 | 80 kB | true | false |
| buyer_tier_history | unknown | 24 kB | true | false |
| buyer_wallet_transactions | unknown | 104 kB | true | false |
| buyer_wallets | unknown | 64 kB | true | false |
| buyer_wishlist_items | unknown | 64 kB | true | false |
| buyers | 9 | 80 kB | true | false |
| cancellation_messages | unknown | 48 kB | true | false |
| chat_messages | 0 | 240 kB | true | false |
| chat_room | 3 | 128 kB | true | false |
| commission_settings | 1 | 32 kB | true | false |
| complaint_admin_replies | 2 | 48 kB | true | false |
| complaints | 2 | 64 kB | true | false |
| countries | 5 | 40 kB | true | false |
| country_tax_ledger | 10 | 64 kB | true | false |
| currency_rates | 5 | 80 kB | true | false |
| deal_items | 27 | 64 kB | true | false |
| deal_offers | unknown | 48 kB | true | false |
| deal_share_items | unknown | 64 kB | true | false |
| deal_share_wallet_transactions | unknown | 56 kB | true | false |
| deal_shares | unknown | 64 kB | true | false |
| dispute_activity_log | unknown | 24 kB | true | false |
| dispute_messages | unknown | 24 kB | true | false |
| disputes | unknown | 56 kB | true | false |
| email_logs | 71 | 328 kB | true | false |
| email_templates | 4 | 128 kB | true | false |
| home_hero_banners | unknown | 104 kB | true | false |
| mcp_oauth_auth_codes | 7 | 48 kB | true | false |
| mcp_oauth_clients | unknown | 64 kB | true | false |
| mcp_oauth_tokens | 74 | 160 kB | true | false |
| notifications | 245 | 176 kB | true | false |
| offer_history | unknown | 48 kB | true | false |
| offers | 7 | 144 kB | true | false |
| order_email_log | unknown | 72 kB | true | false |
| order_items | 5 | 72 kB | true | false |
| order_status_history | unknown | 48 kB | true | false |
| orders | 11 | 360 kB | true | false |
| otp_codes | 5 | 104 kB | true | false |
| paid_promotions | 0 | 32 kB | true | false |
| payout_order_items | unknown | 72 kB | true | false |
| payout_schedule_settings | unknown | 32 kB | true | false |
| platform_settings | unknown | 32 kB | true | false |
| products | 920 | 31 MB | true | false |
| profiles | 4 | 48 kB | true | false |
| return_requests | 0 | 136 kB | true | false |
| reviews | 3 | 112 kB | true | false |
| search_logs | 17,541 | 7104 kB | true | false |
| search_suggestion_blocklist | unknown | 48 kB | true | false |
| search_synonym_groups | unknown | 72 kB | true | false |
| seller_api_keys | 9 | 96 kB | true | false |
| seller_api_message_logs | unknown | 24 kB | true | false |
| seller_api_request_logs | 51 | 96 kB | true | false |
| seller_coupon_redemptions | unknown | 24 kB | true | false |
| seller_coupons | unknown | 80 kB | true | false |
| seller_customers | unknown | 64 kB | true | false |
| seller_health_snapshots | unknown | 24 kB | true | false |
| seller_mcp_connections | 10 | 48 kB | true | false |
| seller_message_templates | unknown | 24 kB | true | false |
| seller_password_change_requests | unknown | 24 kB | true | false |
| seller_payouts | unknown | 104 kB | true | false |
| seller_penalties | 0 | 24 kB | true | false |
| seller_product_request_quotes | unknown | 64 kB | true | false |
| seller_product_request_settings | unknown | 24 kB | true | false |
| seller_store_settings_edits | unknown | 64 kB | true | false |
| seller_support_messages | 3 | 64 kB | true | false |
| [long value redacted] | unknown | 16 kB | true | false |
| seller_wallet_transactions | unknown | 64 kB | true | false |
| seller_wallets | 0 | 48 kB | true | false |
| sellers | 7 | 304 kB | true | false |
| shipment_trackings | 5 | 136 kB | true | false |
| site_visitor_sessions | 10,287 | 2288 kB | true | false |
| stripe_webhook_events | unknown | 152 kB | true | false |
| tax_rates | 10 | 112 kB | true | false |
| tracking_events | 5 | 32 kB | true | false |
| tracking_verifications | unknown | 32 kB | true | false |
| us_states | 6 | 72 kB | true | false |
| user_oauth_connections | unknown | 64 kB | true | false |
| user_security_activity | 224 | 160 kB | true | false |
| user_security_codes | unknown | 24 kB | true | false |
| user_sessions | 296 | 280 kB | true | false |
| users | 65 | 112 kB | true | false |

## Public columns

| Table | Ordinal | Column | Type | Nullable | Identity | Generated |
| --- | --- | --- | --- | --- | --- | --- |
| accepted_offers | 1 | id | uuid | NO | NO | NEVER |
| accepted_offers | 2 | offer_id | uuid | NO | NO | NEVER |
| accepted_offers | 3 | buyer_id | uuid | YES | NO | NEVER |
| accepted_offers | 4 | product_id | uuid | NO | NO | NEVER |
| accepted_offers | 5 | seller_id | uuid | NO | NO | NEVER |
| accepted_offers | 6 | final_price | numeric | NO | NO | NEVER |
| accepted_offers | 7 | quantity | integer | NO | NO | NEVER |
| accepted_offers | 8 | purchase_deadline | timestamp with time zone | NO | NO | NEVER |
| accepted_offers | 9 | is_used | boolean | NO | NO | NEVER |
| accepted_offers | 10 | order_id | uuid | YES | NO | NEVER |
| accepted_offers | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| accepted_offers | 12 | guest_email | text | YES | NO | NEVER |
| admin_audit_logs | 1 | id | uuid | NO | NO | NEVER |
| admin_audit_logs | 2 | actor_user_id | uuid | YES | NO | NEVER |
| admin_audit_logs | 3 | action | text | NO | NO | NEVER |
| admin_audit_logs | 4 | target_admin_id | uuid | YES | NO | NEVER |
| admin_audit_logs | 5 | metadata | jsonb | NO | NO | NEVER |
| admin_audit_logs | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| admins | 1 | id | uuid | NO | NO | NEVER |
| admins | 2 | user_id | uuid | NO | NO | NEVER |
| admins | 3 | name | text | NO | NO | NEVER |
| admins | 4 | email | text | NO | NO | NEVER |
| admins | 5 | role | text | NO | NO | NEVER |
| admins | 6 | status | text | NO | NO | NEVER |
| admins | 7 | permissions | jsonb | NO | NO | NEVER |
| admins | 8 | invited_by_user_id | uuid | YES | NO | NEVER |
| admins | 9 | invite_token | text | YES | NO | NEVER |
| admins | 10 | invite_token_expires_at | timestamp with time zone | YES | NO | NEVER |
| admins | 11 | invite_status | text | NO | NO | NEVER |
| admins | 12 | last_login_at | timestamp with time zone | YES | NO | NEVER |
| admins | 13 | created_at | timestamp with time zone | NO | NO | NEVER |
| admins | 14 | updated_at | timestamp with time zone | NO | NO | NEVER |
| agreement_acceptances | 1 | id | uuid | NO | NO | NEVER |
| agreement_acceptances | 2 | user_id | uuid | NO | NO | NEVER |
| agreement_acceptances | 3 | agreement_version_id | uuid | NO | NO | NEVER |
| agreement_acceptances | 4 | role | text | NO | NO | NEVER |
| agreement_acceptances | 5 | accepted_at | timestamp with time zone | NO | NO | NEVER |
| agreement_acceptances | 6 | ip_address | text | YES | NO | NEVER |
| agreement_acceptances | 7 | user_agent | text | YES | NO | NEVER |
| agreement_acceptances | 8 | acceptance_method | text | NO | NO | NEVER |
| agreement_acceptances | 9 | signature_storage_path | text | YES | NO | NEVER |
| agreement_acceptances | 10 | signature_image_url | text | YES | NO | NEVER |
| agreement_acceptances | 11 | typed_signature_name | text | YES | NO | NEVER |
| agreement_acceptances | 12 | context | text | YES | NO | NEVER |
| agreement_templates | 1 | id | uuid | NO | NO | NEVER |
| agreement_templates | 2 | slug | text | NO | NO | NEVER |
| agreement_templates | 3 | title | text | NO | NO | NEVER |
| agreement_templates | 4 | audience | text | NO | NO | NEVER |
| agreement_templates | 5 | is_mandatory | boolean | NO | NO | NEVER |
| agreement_templates | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| agreement_templates | 7 | updated_at | timestamp with time zone | NO | NO | NEVER |
| agreement_versions | 1 | id | uuid | NO | NO | NEVER |
| agreement_versions | 2 | template_id | uuid | NO | NO | NEVER |
| agreement_versions | 3 | version_number | integer | NO | NO | NEVER |
| agreement_versions | 4 | content_html | text | NO | NO | NEVER |
| agreement_versions | 5 | content_hash | text | NO | NO | NEVER |
| agreement_versions | 6 | signature_image_url | text | YES | NO | NEVER |
| agreement_versions | 7 | effective_at | timestamp with time zone | NO | NO | NEVER |
| agreement_versions | 8 | published_by | uuid | YES | NO | NEVER |
| agreement_versions | 9 | requires_reacceptance | boolean | NO | NO | NEVER |
| agreement_versions | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| blog_posts | 1 | id | uuid | NO | NO | NEVER |
| blog_posts | 2 | title | text | NO | NO | NEVER |
| blog_posts | 3 | slug | text | NO | NO | NEVER |
| blog_posts | 4 | content | text | NO | NO | NEVER |
| blog_posts | 5 | meta_description | text | YES | NO | NEVER |
| blog_posts | 6 | cover_image | text | YES | NO | NEVER |
| blog_posts | 7 | published_at | timestamp with time zone | NO | NO | NEVER |
| blog_posts | 8 | is_published | boolean | NO | NO | NEVER |
| blog_posts | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| blog_posts | 10 | updated_at | timestamp with time zone | NO | NO | NEVER |
| blog_posts | 11 | cta_enabled | boolean | NO | NO | NEVER |
| blog_posts | 12 | cta_message | text | YES | NO | NEVER |
| blog_posts | 13 | cta_button_label | text | YES | NO | NEVER |
| blog_posts | 14 | cta_destination | text | YES | NO | NEVER |
| brand_approval_requests | 1 | id | uuid | NO | NO | NEVER |
| brand_approval_requests | 2 | seller_id | uuid | NO | NO | NEVER |
| brand_approval_requests | 3 | brand_name | text | NO | NO | NEVER |
| brand_approval_requests | 4 | product_category | text | YES | NO | NEVER |
| brand_approval_requests | 5 | documentation_storage_path | text | YES | NO | NEVER |
| brand_approval_requests | 6 | documentation_url | text | YES | NO | NEVER |
| brand_approval_requests | 7 | status | text | NO | NO | NEVER |
| brand_approval_requests | 8 | reviewed_by | uuid | YES | NO | NEVER |
| brand_approval_requests | 9 | reviewed_at | timestamp with time zone | YES | NO | NEVER |
| brand_approval_requests | 10 | notes | text | YES | NO | NEVER |
| brand_approval_requests | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_addresses | 1 | id | uuid | NO | NO | NEVER |
| buyer_addresses | 2 | user_id | uuid | NO | NO | NEVER |
| buyer_addresses | 3 | full_name | text | NO | NO | NEVER |
| buyer_addresses | 4 | phone | text | NO | NO | NEVER |
| buyer_addresses | 5 | phone_country_code | text | NO | NO | NEVER |
| buyer_addresses | 6 | address_line1 | text | NO | NO | NEVER |
| buyer_addresses | 7 | address_line2 | text | YES | NO | NEVER |
| buyer_addresses | 8 | city | text | NO | NO | NEVER |
| buyer_addresses | 9 | state | text | NO | NO | NEVER |
| buyer_addresses | 10 | postal_code | text | NO | NO | NEVER |
| buyer_addresses | 11 | country_code | text | NO | NO | NEVER |
| buyer_addresses | 12 | country_name | text | YES | NO | NEVER |
| buyer_addresses | 13 | is_default | boolean | NO | NO | NEVER |
| buyer_addresses | 14 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_addresses | 15 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_addresses | 16 | label | text | NO | NO | NEVER |
| buyer_addresses | 17 | icon_type | text | NO | NO | NEVER |
| buyer_cart_items | 1 | id | uuid | NO | NO | NEVER |
| buyer_cart_items | 2 | user_id | uuid | NO | NO | NEVER |
| buyer_cart_items | 3 | product_id | uuid | NO | NO | NEVER |
| buyer_cart_items | 4 | quantity | integer | NO | NO | NEVER |
| buyer_cart_items | 5 | variant_key | text | NO | NO | NEVER |
| buyer_cart_items | 6 | variant_id | text | YES | NO | NEVER |
| buyer_cart_items | 7 | variant_options | jsonb | NO | NO | NEVER |
| buyer_cart_items | 8 | variant_label | text | YES | NO | NEVER |
| buyer_cart_items | 9 | variant_image_url | text | YES | NO | NEVER |
| buyer_cart_items | 10 | unit_price_gbp | numeric | YES | NO | NEVER |
| buyer_cart_items | 11 | free_gift | jsonb | YES | NO | NEVER |
| buyer_cart_items | 12 | selected_for_checkout | boolean | NO | NO | NEVER |
| buyer_cart_items | 13 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_cart_items | 14 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_deal_requests | 1 | id | uuid | NO | NO | NEVER |
| buyer_deal_requests | 2 | buyer_user_id | uuid | YES | NO | NEVER |
| buyer_deal_requests | 3 | buyer_name | text | NO | NO | NEVER |
| buyer_deal_requests | 4 | buyer_email | text | YES | NO | NEVER |
| buyer_deal_requests | 5 | title | text | NO | NO | NEVER |
| buyer_deal_requests | 6 | description | text | NO | NO | NEVER |
| buyer_deal_requests | 7 | categories | jsonb | NO | NO | NEVER |
| buyer_deal_requests | 8 | status | text | NO | NO | NEVER |
| buyer_deal_requests | 9 | notify_sellers | boolean | NO | NO | NEVER |
| buyer_deal_requests | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_deal_requests | 11 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_deal_requests | 12 | expires_at | timestamp with time zone | YES | NO | NEVER |
| buyer_engagement_items | 1 | id | uuid | NO | NO | NEVER |
| buyer_engagement_items | 2 | user_id | uuid | NO | NO | NEVER |
| buyer_engagement_items | 3 | product_id | uuid | NO | NO | NEVER |
| buyer_engagement_items | 4 | kind | text | NO | NO | NEVER |
| buyer_engagement_items | 5 | variant_key | text | NO | NO | NEVER |
| buyer_engagement_items | 6 | price_at_add | numeric | YES | NO | NEVER |
| buyer_engagement_items | 7 | cart_reminded_at | timestamp with time zone | YES | NO | NEVER |
| buyer_engagement_items | 8 | price_drop_notified_at | timestamp with time zone | YES | NO | NEVER |
| buyer_engagement_items | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_engagement_items | 10 | updated_at | timestamp with time zone | NO | NO | NEVER |
| [long value redacted] | 1 | id | uuid | NO | NO | NEVER |
| [long value redacted] | 2 | request_id | uuid | NO | NO | NEVER |
| [long value redacted] | 3 | quote_id | uuid | NO | NO | NEVER |
| [long value redacted] | 4 | buyer_id | uuid | NO | NO | NEVER |
| [long value redacted] | 5 | seller_id | uuid | NO | NO | NEVER |
| [long value redacted] | 6 | requested_changes | text | NO | NO | NEVER |
| [long value redacted] | 7 | request_snapshot | jsonb | NO | NO | NEVER |
| [long value redacted] | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| [long value redacted] | 9 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_product_requests | 1 | id | uuid | NO | NO | NEVER |
| buyer_product_requests | 2 | user_id | uuid | YES | NO | NEVER |
| buyer_product_requests | 3 | request_code | text | NO | NO | NEVER |
| buyer_product_requests | 4 | title | text | NO | NO | NEVER |
| buyer_product_requests | 5 | quantity | integer | NO | NO | NEVER |
| buyer_product_requests | 6 | target_price_gbp | numeric | YES | NO | NEVER |
| buyer_product_requests | 7 | notes | text | YES | NO | NEVER |
| buyer_product_requests | 8 | image_url | text | YES | NO | NEVER |
| buyer_product_requests | 9 | status | text | NO | NO | NEVER |
| buyer_product_requests | 10 | related_order_id | uuid | YES | NO | NEVER |
| buyer_product_requests | 11 | admin_notes | text | YES | NO | NEVER |
| buyer_product_requests | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_product_requests | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_product_requests | 14 | category | text | YES | NO | NEVER |
| buyer_product_requests | 15 | description | text | YES | NO | NEVER |
| buyer_product_requests | 16 | preferred_delivery_date | date | YES | NO | NEVER |
| buyer_product_requests | 17 | image_urls | jsonb | NO | NO | NEVER |
| buyer_product_requests | 18 | delivery_country | text | YES | NO | NEVER |
| buyer_product_requests | 19 | delivery_country_code | text | YES | NO | NEVER |
| buyer_product_requests | 20 | guest_email | text | YES | NO | NEVER |
| buyer_stats | 1 | id | uuid | NO | NO | NEVER |
| buyer_stats | 2 | buyer_id | uuid | NO | NO | NEVER |
| buyer_stats | 3 | total_orders | integer | YES | NO | NEVER |
| buyer_stats | 4 | total_spent | numeric | YES | NO | NEVER |
| buyer_stats | 5 | cancellations | integer | YES | NO | NEVER |
| buyer_stats | 6 | last_order_at | timestamp without time zone | YES | NO | NEVER |
| buyer_stats | 7 | is_top_buyer | boolean | YES | NO | NEVER |
| buyer_stats | 8 | gifts_received | integer | YES | NO | NEVER |
| buyer_support_messages | 1 | id | uuid | NO | NO | NEVER |
| buyer_support_messages | 2 | buyer_id | uuid | NO | NO | NEVER |
| buyer_support_messages | 3 | sender_role | text | NO | NO | NEVER |
| buyer_support_messages | 4 | body | text | YES | NO | NEVER |
| buyer_support_messages | 5 | image_path | text | YES | NO | NEVER |
| buyer_support_messages | 6 | image_url | text | YES | NO | NEVER |
| buyer_support_messages | 7 | video_path | text | YES | NO | NEVER |
| buyer_support_messages | 8 | video_url | text | YES | NO | NEVER |
| buyer_support_messages | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_support_messages | 10 | is_read | boolean | NO | NO | NEVER |
| buyer_support_messages | 11 | read_at | timestamp with time zone | YES | NO | NEVER |
| buyer_tier_history | 1 | id | uuid | NO | NO | NEVER |
| buyer_tier_history | 2 | buyer_user_id | uuid | NO | NO | NEVER |
| buyer_tier_history | 3 | from_tier | text | NO | NO | NEVER |
| buyer_tier_history | 4 | to_tier | text | NO | NO | NEVER |
| buyer_tier_history | 5 | orders_30d | integer | NO | NO | NEVER |
| buyer_tier_history | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_wallet_transactions | 1 | id | uuid | NO | NO | NEVER |
| buyer_wallet_transactions | 2 | wallet_id | uuid | NO | NO | NEVER |
| buyer_wallet_transactions | 3 | user_id | uuid | NO | NO | NEVER |
| buyer_wallet_transactions | 4 | type | text | NO | NO | NEVER |
| buyer_wallet_transactions | 5 | amount | numeric | NO | NO | NEVER |
| buyer_wallet_transactions | 6 | balance_after | numeric | NO | NO | NEVER |
| buyer_wallet_transactions | 7 | related_order_id | uuid | YES | NO | NEVER |
| buyer_wallet_transactions | 8 | stripe_payment_intent_id | text | YES | NO | NEVER |
| buyer_wallet_transactions | 9 | stripe_checkout_session_id | text | YES | NO | NEVER |
| buyer_wallet_transactions | 10 | stripe_refund_id | text | YES | NO | NEVER |
| buyer_wallet_transactions | 11 | status | text | NO | NO | NEVER |
| buyer_wallet_transactions | 12 | description | text | YES | NO | NEVER |
| buyer_wallet_transactions | 13 | metadata | jsonb | NO | NO | NEVER |
| buyer_wallet_transactions | 14 | idempotency_key | text | YES | NO | NEVER |
| buyer_wallet_transactions | 15 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_wallets | 1 | id | uuid | NO | NO | NEVER |
| buyer_wallets | 2 | user_id | uuid | NO | NO | NEVER |
| buyer_wallets | 3 | balance | numeric | NO | NO | NEVER |
| buyer_wallets | 4 | currency | text | NO | NO | NEVER |
| buyer_wallets | 5 | stripe_customer_id | text | YES | NO | NEVER |
| buyer_wallets | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_wallets | 7 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyer_wishlist_items | 1 | id | uuid | NO | NO | NEVER |
| buyer_wishlist_items | 2 | user_id | uuid | NO | NO | NEVER |
| buyer_wishlist_items | 3 | product_id | uuid | NO | NO | NEVER |
| buyer_wishlist_items | 4 | variant_key | text | NO | NO | NEVER |
| buyer_wishlist_items | 5 | variant_id | text | YES | NO | NEVER |
| buyer_wishlist_items | 6 | variant_options | jsonb | NO | NO | NEVER |
| buyer_wishlist_items | 7 | variant_label | text | YES | NO | NEVER |
| buyer_wishlist_items | 8 | variant_image_url | text | YES | NO | NEVER |
| buyer_wishlist_items | 9 | unit_price_gbp | numeric | YES | NO | NEVER |
| buyer_wishlist_items | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyer_wishlist_items | 11 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyers | 1 | id | uuid | NO | NO | NEVER |
| buyers | 2 | user_id | uuid | NO | NO | NEVER |
| buyers | 3 | email | text | YES | NO | NEVER |
| buyers | 4 | full_name | text | YES | NO | NEVER |
| buyers | 5 | password_hash | text | YES | NO | NEVER |
| buyers | 6 | is_active | boolean | NO | NO | NEVER |
| buyers | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| buyers | 8 | updated_at | timestamp with time zone | NO | NO | NEVER |
| buyers | 9 | shipping_full_name | text | YES | NO | NEVER |
| buyers | 10 | shipping_phone | text | YES | NO | NEVER |
| buyers | 11 | shipping_phone_country_code | text | YES | NO | NEVER |
| buyers | 12 | shipping_address_full | text | YES | NO | NEVER |
| buyers | 13 | shipping_country_code | text | YES | NO | NEVER |
| buyers | 14 | shipping_country_name | text | YES | NO | NEVER |
| buyers | 15 | shipping_state | text | YES | NO | NEVER |
| buyers | 16 | shipping_state_code | text | YES | NO | NEVER |
| buyers | 17 | shipping_city | text | YES | NO | NEVER |
| buyers | 18 | shipping_postal_code | text | YES | NO | NEVER |
| buyers | 19 | saved_address_updated_at | timestamp with time zone | YES | NO | NEVER |
| buyers | 20 | membership_tier | text | NO | NO | NEVER |
| buyers | 21 | tier_orders_30d | integer | NO | NO | NEVER |
| buyers | 22 | tier_progress | jsonb | NO | NO | NEVER |
| buyers | 23 | tier_updated_at | timestamp with time zone | YES | NO | NEVER |
| buyers | 24 | shipping_address_line2 | text | YES | NO | NEVER |
| cancellation_messages | 1 | id | uuid | NO | NO | NEVER |
| cancellation_messages | 2 | order_id | uuid | NO | NO | NEVER |
| cancellation_messages | 3 | sender_type | text | NO | NO | NEVER |
| cancellation_messages | 4 | sender_id | uuid | YES | NO | NEVER |
| cancellation_messages | 5 | sender_name | text | YES | NO | NEVER |
| cancellation_messages | 6 | message | text | NO | NO | NEVER |
| cancellation_messages | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| chat_messages | 1 | id | uuid | NO | NO | NEVER |
| chat_messages | 2 | room_id | uuid | NO | NO | NEVER |
| chat_messages | 3 | sender_id | uuid | NO | NO | NEVER |
| chat_messages | 4 | body | text | NO | NO | NEVER |
| chat_messages | 5 | is_read | boolean | NO | NO | NEVER |
| chat_messages | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| chat_messages | 7 | sender_type | text | YES | NO | NEVER |
| chat_messages | 8 | attachment_url | text | YES | NO | NEVER |
| chat_messages | 9 | attachment_type | text | YES | NO | NEVER |
| chat_messages | 10 | attachment_name | text | YES | NO | NEVER |
| chat_messages | 11 | attachment_size | bigint | YES | NO | NEVER |
| chat_messages | 12 | read_at | timestamp with time zone | YES | NO | NEVER |
| chat_room | 1 | id | uuid | NO | NO | NEVER |
| chat_room | 2 | seller_id | uuid | NO | NO | NEVER |
| chat_room | 3 | buyer_id | uuid | NO | NO | NEVER |
| chat_room | 4 | created_at | timestamp with time zone | NO | NO | NEVER |
| chat_room | 5 | updated_at | timestamp with time zone | NO | NO | NEVER |
| chat_room | 6 | buyer_name | text | YES | NO | NEVER |
| chat_room | 7 | buyer_email | text | YES | NO | NEVER |
| chat_room | 8 | seller_name | text | YES | NO | NEVER |
| chat_room | 9 | seller_email | text | YES | NO | NEVER |
| chat_room | 10 | seller_avg_response_minutes | numeric | YES | NO | NEVER |
| chat_room | 11 | seller_last_response_at | timestamp with time zone | YES | NO | NEVER |
| chat_room | 12 | buyer_last_message_at | timestamp with time zone | YES | NO | NEVER |
| chat_room | 13 | archived_by_seller | boolean | NO | NO | NEVER |
| commission_settings | 1 | id | smallint | NO | NO | NEVER |
| commission_settings | 2 | buyer_buffer_percentage | numeric | NO | NO | NEVER |
| commission_settings | 3 | seller_commission_percentage | numeric | NO | NO | NEVER |
| commission_settings | 4 | seller_gateway_fee_percentage | numeric | NO | NO | NEVER |
| commission_settings | 5 | updated_at | timestamp with time zone | NO | NO | NEVER |
| commission_settings | 6 | custom_fees | jsonb | NO | NO | NEVER |
| complaint_admin_replies | 1 | id | uuid | NO | NO | NEVER |
| complaint_admin_replies | 2 | complaint_id | uuid | NO | NO | NEVER |
| complaint_admin_replies | 3 | subject | text | YES | NO | NEVER |
| complaint_admin_replies | 4 | body_plain | text | NO | NO | NEVER |
| complaint_admin_replies | 5 | created_at | timestamp with time zone | NO | NO | NEVER |
| complaints | 1 | id | uuid | NO | NO | NEVER |
| complaints | 2 | complainant_type | text | NO | NO | NEVER |
| complaints | 3 | user_id | uuid | NO | NO | NEVER |
| complaints | 4 | body | text | NO | NO | NEVER |
| complaints | 5 | image_paths | jsonb | NO | NO | NEVER |
| complaints | 6 | video_paths | jsonb | NO | NO | NEVER |
| complaints | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| countries | 1 | id | uuid | NO | NO | NEVER |
| countries | 2 | code | character varying | NO | NO | NEVER |
| countries | 3 | name | character varying | NO | NO | NEVER |
| countries | 4 | currency | character varying | NO | NO | NEVER |
| countries | 5 | vat_rate | numeric | YES | NO | NEVER |
| countries | 6 | sales_tax_rate | numeric | YES | NO | NEVER |
| countries | 7 | is_active | boolean | YES | NO | NEVER |
| countries | 8 | supported | boolean | YES | NO | NEVER |
| country_settings | 1 | country_code | text | YES | NO | NEVER |
| country_settings | 2 | currency_code | text | YES | NO | NEVER |
| country_settings | 3 | exchange_rate | numeric | YES | NO | NEVER |
| country_settings | 4 | buffer_percentage | numeric | YES | NO | NEVER |
| country_settings | 5 | tax_rate | numeric | YES | NO | NEVER |
| country_settings | 6 | rates_updated_at | timestamp with time zone | YES | NO | NEVER |
| country_settings | 7 | tax_updated_at | timestamp with time zone | YES | NO | NEVER |
| country_tax_ledger | 1 | country_code | text | NO | NO | NEVER |
| country_tax_ledger | 2 | country_name | text | NO | NO | NEVER |
| country_tax_ledger | 3 | total_tax_collected | numeric | NO | NO | NEVER |
| country_tax_ledger | 4 | last_settled_at | timestamp with time zone | YES | NO | NEVER |
| country_tax_ledger | 5 | updated_at | timestamp with time zone | NO | NO | NEVER |
| country_tax_ledger | 6 | ledger_key | text | NO | NO | NEVER |
| country_tax_ledger | 7 | state_code | text | YES | NO | NEVER |
| currency_rates | 1 | id | bigint | NO | YES | NEVER |
| currency_rates | 2 | country_code | text | NO | NO | NEVER |
| currency_rates | 3 | currency_code | text | NO | NO | NEVER |
| currency_rates | 4 | exchange_rate | numeric | NO | NO | NEVER |
| currency_rates | 5 | updated_at | timestamp with time zone | NO | NO | NEVER |
| currency_rates | 6 | buffer_percentage | numeric | NO | NO | NEVER |
| deal_items | 1 | id | uuid | NO | NO | NEVER |
| deal_items | 2 | deal_id | uuid | NO | NO | NEVER |
| deal_items | 3 | seller_id | uuid | NO | NO | NEVER |
| deal_items | 4 | product_id | uuid | YES | NO | NEVER |
| deal_items | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| deal_items | 7 | offer_id | uuid | YES | NO | NEVER |
| deal_offers | 1 | id | uuid | NO | NO | NEVER |
| deal_offers | 2 | deal_id | uuid | NO | NO | NEVER |
| deal_offers | 3 | seller_id | uuid | NO | NO | NEVER |
| deal_offers | 4 | status | text | NO | NO | NEVER |
| deal_offers | 5 | sent_at | timestamp with time zone | NO | NO | NEVER |
| deal_offers | 6 | seen_by_buyer | boolean | NO | NO | NEVER |
| deal_offers | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| deal_share_items | 1 | id | uuid | NO | NO | NEVER |
| deal_share_items | 2 | share_id | uuid | NO | NO | NEVER |
| deal_share_items | 3 | product_id | uuid | NO | NO | NEVER |
| deal_share_items | 4 | seller_id | uuid | YES | NO | NEVER |
| deal_share_items | 5 | title | text | NO | NO | NEVER |
| deal_share_items | 6 | image_url | text | YES | NO | NEVER |
| deal_share_items | 7 | seller_price_snapshot_gbp | numeric | NO | NO | NEVER |
| deal_share_items | 8 | resell_price_gbp | numeric | NO | NO | NEVER |
| deal_share_items | 9 | sort_order | integer | NO | NO | NEVER |
| deal_share_items | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| deal_share_items | 11 | profit_per_unit_gbp | numeric | NO | NO | NEVER |
| deal_share_wallet_transactions | 1 | id | uuid | NO | NO | NEVER |
| deal_share_wallet_transactions | 2 | reseller_buyer_id | uuid | NO | NO | NEVER |
| deal_share_wallet_transactions | 3 | share_id | uuid | NO | NO | NEVER |
| deal_share_wallet_transactions | 4 | order_id | uuid | NO | NO | NEVER |
| deal_share_wallet_transactions | 5 | order_item_id | uuid | NO | NO | NEVER |
| deal_share_wallet_transactions | 6 | product_id | uuid | YES | NO | NEVER |
| deal_share_wallet_transactions | 7 | amount_gbp | numeric | NO | NO | NEVER |
| deal_share_wallet_transactions | 8 | status | text | NO | NO | NEVER |
| deal_share_wallet_transactions | 9 | delivered_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 10 | credited_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 11 | cancelled_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 12 | cancel_reason | text | YES | NO | NEVER |
| deal_share_wallet_transactions | 13 | buyer_wallet_tx_id | uuid | YES | NO | NEVER |
| deal_share_wallet_transactions | 14 | created_at | timestamp with time zone | NO | NO | NEVER |
| deal_share_wallet_transactions | 15 | updated_at | timestamp with time zone | NO | NO | NEVER |
| deal_share_wallet_transactions | 16 | awaiting_approval_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 17 | approved_by | uuid | YES | NO | NEVER |
| deal_share_wallet_transactions | 18 | approved_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 19 | rejected_by | uuid | YES | NO | NEVER |
| deal_share_wallet_transactions | 20 | rejected_at | timestamp with time zone | YES | NO | NEVER |
| deal_share_wallet_transactions | 21 | reject_reason | text | YES | NO | NEVER |
| deal_share_wallet_transactions | 22 | admin_notified_at | timestamp with time zone | YES | NO | NEVER |
| deal_shares | 1 | id | uuid | NO | NO | NEVER |
| deal_shares | 2 | reseller_buyer_id | uuid | NO | NO | NEVER |
| deal_shares | 3 | deal_id | uuid | YES | NO | NEVER |
| deal_shares | 4 | scope | text | NO | NO | NEVER |
| deal_shares | 5 | product_id | uuid | YES | NO | NEVER |
| deal_shares | 6 | deal_item_id | uuid | YES | NO | NEVER |
| deal_shares | 7 | title | text | NO | NO | NEVER |
| deal_shares | 8 | status | text | NO | NO | NEVER |
| deal_shares | 9 | seller_total_snapshot_gbp | numeric | NO | NO | NEVER |
| deal_shares | 10 | resell_total_snapshot_gbp | numeric | NO | NO | NEVER |
| deal_shares | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| deal_shares | 12 | updated_at | timestamp with time zone | NO | NO | NEVER |
| dispute_activity_log | 1 | id | uuid | NO | NO | NEVER |
| dispute_activity_log | 2 | dispute_id | uuid | NO | NO | NEVER |
| dispute_activity_log | 3 | action | text | NO | NO | NEVER |
| dispute_activity_log | 4 | actor_name | text | YES | NO | NEVER |
| dispute_activity_log | 5 | actor_type | text | YES | NO | NEVER |
| dispute_activity_log | 6 | metadata | jsonb | NO | NO | NEVER |
| dispute_activity_log | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| dispute_messages | 1 | id | uuid | NO | NO | NEVER |
| dispute_messages | 2 | dispute_id | uuid | NO | NO | NEVER |
| dispute_messages | 3 | sender_type | text | NO | NO | NEVER |
| dispute_messages | 4 | sender_id | uuid | YES | NO | NEVER |
| dispute_messages | 5 | sender_name | text | YES | NO | NEVER |
| dispute_messages | 6 | message | text | NO | NO | NEVER |
| dispute_messages | 7 | attachments | jsonb | NO | NO | NEVER |
| dispute_messages | 8 | is_internal_note | boolean | NO | NO | NEVER |
| dispute_messages | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| disputes | 1 | id | uuid | NO | NO | NEVER |
| disputes | 2 | dispute_code | text | NO | NO | NEVER |
| disputes | 3 | order_id | uuid | NO | NO | NEVER |
| disputes | 4 | buyer_id | uuid | NO | NO | NEVER |
| disputes | 5 | seller_id | uuid | NO | NO | NEVER |
| disputes | 6 | reason | text | NO | NO | NEVER |
| disputes | 7 | description | text | YES | NO | NEVER |
| disputes | 8 | priority | text | NO | NO | NEVER |
| disputes | 9 | status | text | NO | NO | NEVER |
| disputes | 10 | amount | numeric | NO | NO | NEVER |
| disputes | 11 | item_price | numeric | NO | NO | NEVER |
| disputes | 12 | shipping_fee | numeric | NO | NO | NEVER |
| disputes | 13 | tax | numeric | NO | NO | NEVER |
| disputes | 14 | total_amount | numeric | NO | NO | NEVER |
| disputes | 15 | refunded_amount | numeric | NO | NO | NEVER |
| disputes | 16 | refund_method | text | YES | NO | NEVER |
| disputes | 17 | stripe_refund_id | text | YES | NO | NEVER |
| disputes | 18 | attachments | jsonb | NO | NO | NEVER |
| disputes | 19 | assigned_admin_id | uuid | YES | NO | NEVER |
| disputes | 20 | opened_at | timestamp with time zone | NO | NO | NEVER |
| disputes | 21 | resolved_at | timestamp with time zone | YES | NO | NEVER |
| disputes | 22 | created_at | timestamp with time zone | NO | NO | NEVER |
| disputes | 23 | updated_at | timestamp with time zone | NO | NO | NEVER |
| disputes | 24 | response_deadline_at | timestamp with time zone | YES | NO | NEVER |
| disputes | 25 | resolution_type | text | YES | NO | NEVER |
| disputes | 26 | resolution_amount | numeric | YES | NO | NEVER |
| disputes | 27 | resolution_note | text | YES | NO | NEVER |
| disputes | 28 | resolution_status | text | YES | NO | NEVER |
| disputes | 29 | resolution_submitted_by | uuid | YES | NO | NEVER |
| disputes | 30 | resolution_submitted_at | timestamp with time zone | YES | NO | NEVER |
| disputes | 31 | replacement_tracking_number | text | YES | NO | NEVER |
| disputes | 32 | quality_defect | boolean | NO | NO | NEVER |
| email_logs | 1 | id | uuid | NO | NO | NEVER |
| email_logs | 2 | recipient | text | NO | NO | NEVER |
| email_logs | 3 | type | text | NO | NO | NEVER |
| email_logs | 4 | status | text | NO | NO | NEVER |
| email_logs | 5 | sent_at | timestamp with time zone | NO | NO | NEVER |
| email_logs | 6 | error_message | text | YES | NO | NEVER |
| email_logs | 7 | subject | text | YES | NO | NEVER |
| email_logs | 8 | html_body | text | YES | NO | NEVER |
| email_logs | 9 | audience | text | YES | NO | NEVER |
| email_logs | 10 | recipient_name | text | YES | NO | NEVER |
| email_logs | 11 | recipient_user_id | uuid | YES | NO | NEVER |
| email_logs | 12 | sent_by_admin_id | uuid | YES | NO | NEVER |
| email_templates | 1 | id | uuid | NO | NO | NEVER |
| email_templates | 2 | type | text | NO | NO | NEVER |
| email_templates | 3 | audience | text | NO | NO | NEVER |
| email_templates | 4 | title | text | NO | NO | NEVER |
| email_templates | 5 | occasion | text | NO | NO | NEVER |
| email_templates | 6 | trigger_event | text | NO | NO | NEVER |
| email_templates | 7 | subject_template | text | NO | NO | NEVER |
| email_templates | 8 | html_body | text | NO | NO | NEVER |
| email_templates | 9 | plain_text_template | text | YES | NO | NEVER |
| email_templates | 10 | is_system | boolean | NO | NO | NEVER |
| email_templates | 11 | is_active | boolean | NO | NO | NEVER |
| email_templates | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| email_templates | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| home_hero_banners | 1 | id | uuid | NO | NO | NEVER |
| home_hero_banners | 2 | sort_order | integer | NO | NO | NEVER |
| home_hero_banners | 3 | image_url | text | NO | NO | NEVER |
| home_hero_banners | 4 | interval_seconds | integer | NO | NO | NEVER |
| home_hero_banners | 5 | is_enabled | boolean | NO | NO | NEVER |
| home_hero_banners | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| home_hero_banners | 7 | updated_at | timestamp with time zone | NO | NO | NEVER |
| home_hero_banners | 8 | title | text | NO | NO | NEVER |
| home_hero_banners | 9 | subtitle | text | NO | NO | NEVER |
| home_hero_banners | 10 | description | text | NO | NO | NEVER |
| home_hero_banners | 11 | button_text | text | NO | NO | NEVER |
| home_hero_banners | 12 | button_link | text | NO | NO | NEVER |
| home_hero_banners | 13 | link_type | text | NO | NO | NEVER |
| home_hero_banners | 14 | mobile_image_url | text | YES | NO | NEVER |
| home_hero_banners | 15 | video_url | text | YES | NO | NEVER |
| home_hero_banners | 16 | banner_type | text | NO | NO | NEVER |
| home_hero_banners | 17 | target_audience | text | NO | NO | NEVER |
| home_hero_banners | 18 | start_date | date | YES | NO | NEVER |
| home_hero_banners | 19 | end_date | date | YES | NO | NEVER |
| home_hero_banners | 20 | open_in_new_tab | boolean | NO | NO | NEVER |
| home_hero_banners | 21 | show_on_mobile | boolean | NO | NO | NEVER |
| home_hero_banners | 22 | show_button | boolean | NO | NO | NEVER |
| home_hero_banners | 23 | title_position | jsonb | NO | NO | NEVER |
| home_hero_banners | 24 | subtitle_position | jsonb | NO | NO | NEVER |
| home_hero_banners | 25 | description_position | jsonb | NO | NO | NEVER |
| home_hero_banners | 26 | button_position | jsonb | NO | NO | NEVER |
| home_hero_banners | 27 | title_style | jsonb | NO | NO | NEVER |
| home_hero_banners | 28 | subtitle_style | jsonb | NO | NO | NEVER |
| home_hero_banners | 29 | description_style | jsonb | NO | NO | NEVER |
| home_hero_banners | 30 | button_style | jsonb | NO | NO | NEVER |
| home_hero_banners | 31 | banner_buttons | jsonb | NO | NO | NEVER |
| mcp_oauth_auth_codes | 1 | code_hash | text | NO | NO | NEVER |
| mcp_oauth_auth_codes | 2 | client_id | text | NO | NO | NEVER |
| mcp_oauth_auth_codes | 3 | connection_id | uuid | NO | NO | NEVER |
| mcp_oauth_auth_codes | 4 | seller_id | uuid | NO | NO | NEVER |
| mcp_oauth_auth_codes | 5 | code_challenge | text | NO | NO | NEVER |
| mcp_oauth_auth_codes | 6 | redirect_uri | text | NO | NO | NEVER |
| mcp_oauth_auth_codes | 7 | scopes | ARRAY | NO | NO | NEVER |
| mcp_oauth_auth_codes | 8 | resource | text | YES | NO | NEVER |
| mcp_oauth_auth_codes | 9 | expires_at | timestamp with time zone | NO | NO | NEVER |
| mcp_oauth_auth_codes | 10 | used_at | timestamp with time zone | YES | NO | NEVER |
| mcp_oauth_auth_codes | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| mcp_oauth_clients | 1 | client_id | text | NO | NO | NEVER |
| mcp_oauth_clients | 2 | client_secret_hash | text | YES | NO | NEVER |
| mcp_oauth_clients | 3 | client_name | text | YES | NO | NEVER |
| mcp_oauth_clients | 4 | redirect_uris | ARRAY | NO | NO | NEVER |
| mcp_oauth_clients | 5 | grant_types | ARRAY | NO | NO | NEVER |
| mcp_oauth_clients | 6 | response_types | ARRAY | NO | NO | NEVER |
| mcp_oauth_clients | 7 | token_endpoint_auth_method | text | NO | NO | NEVER |
| mcp_oauth_clients | 8 | metadata | jsonb | NO | NO | NEVER |
| mcp_oauth_clients | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| mcp_oauth_tokens | 1 | id | uuid | NO | NO | NEVER |
| mcp_oauth_tokens | 2 | token_hash | text | NO | NO | NEVER |
| mcp_oauth_tokens | 3 | token_kind | text | NO | NO | NEVER |
| mcp_oauth_tokens | 4 | connection_id | uuid | NO | NO | NEVER |
| mcp_oauth_tokens | 5 | seller_id | uuid | NO | NO | NEVER |
| mcp_oauth_tokens | 6 | client_id | text | NO | NO | NEVER |
| mcp_oauth_tokens | 7 | scopes | ARRAY | NO | NO | NEVER |
| mcp_oauth_tokens | 8 | resource | text | YES | NO | NEVER |
| mcp_oauth_tokens | 9 | expires_at | timestamp with time zone | NO | NO | NEVER |
| mcp_oauth_tokens | 10 | revoked_at | timestamp with time zone | YES | NO | NEVER |
| mcp_oauth_tokens | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| notifications | 1 | id | uuid | NO | NO | NEVER |
| notifications | 2 | user_id | uuid | NO | NO | NEVER |
| notifications | 3 | order_id | uuid | YES | NO | NEVER |
| notifications | 4 | type | character varying | NO | NO | NEVER |
| notifications | 5 | title | character varying | NO | NO | NEVER |
| notifications | 6 | message | text | NO | NO | NEVER |
| notifications | 7 | is_read | boolean | YES | NO | NEVER |
| notifications | 8 | action_url | character varying | YES | NO | NEVER |
| notifications | 9 | image_url | character varying | YES | NO | NEVER |
| notifications | 10 | created_at | timestamp without time zone | YES | NO | NEVER |
| offer_history | 1 | id | uuid | NO | NO | NEVER |
| offer_history | 2 | offer_id | uuid | NO | NO | NEVER |
| offer_history | 3 | actor | text | NO | NO | NEVER |
| offer_history | 4 | price | numeric | NO | NO | NEVER |
| offer_history | 5 | message | text | YES | NO | NEVER |
| offer_history | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| offers | 1 | id | uuid | NO | NO | NEVER |
| offers | 2 | product_id | uuid | NO | NO | NEVER |
| offers | 3 | buyer_id | uuid | YES | NO | NEVER |
| offers | 4 | seller_id | uuid | NO | NO | NEVER |
| offers | 5 | original_price | numeric | NO | NO | NEVER |
| offers | 6 | offered_price | numeric | NO | NO | NEVER |
| offers | 7 | quantity | integer | NO | NO | NEVER |
| offers | 8 | message | text | YES | NO | NEVER |
| offers | 9 | status | text | NO | NO | NEVER |
| offers | 10 | round_number | integer | NO | NO | NEVER |
| offers | 11 | expires_at | timestamp with time zone | NO | NO | NEVER |
| offers | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| offers | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| offers | 14 | selected_variant | jsonb | YES | NO | NEVER |
| offers | 15 | variant_key | text | YES | NO | NEVER |
| offers | 16 | guest_email | text | YES | NO | NEVER |
| order_email_log | 1 | id | uuid | NO | NO | NEVER |
| order_email_log | 2 | order_id | uuid | NO | NO | NEVER |
| order_email_log | 3 | shipment_id | uuid | YES | NO | NEVER |
| order_email_log | 4 | event | text | NO | NO | NEVER |
| order_email_log | 5 | sent_at | timestamp with time zone | NO | NO | NEVER |
| order_email_log | 6 | status | text | NO | NO | NEVER |
| order_email_log | 7 | error | text | YES | NO | NEVER |
| order_email_log | 8 | recipient | text | YES | NO | NEVER |
| order_email_log | 9 | resend_id | text | YES | NO | NEVER |
| order_email_log | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| order_items | 1 | id | uuid | NO | NO | NEVER |
| order_items | 2 | order_id | uuid | NO | NO | NEVER |
| order_items | 3 | product_id | uuid | YES | NO | NEVER |
| order_items | 4 | sku | text | YES | NO | NEVER |
| order_items | 5 | title | text | NO | NO | NEVER |
| order_items | 6 | quantity | integer | NO | NO | NEVER |
| order_items | 7 | unit_price_gbp | numeric | NO | NO | NEVER |
| order_items | 8 | line_total_gbp | numeric | NO | NO | NEVER |
| order_items | 9 | variant_attributes | jsonb | YES | NO | NEVER |
| order_items | 10 | variant_id | text | YES | NO | NEVER |
| order_items | 11 | variant_label | text | YES | NO | NEVER |
| order_items | 12 | image_url | text | YES | NO | NEVER |
| order_items | 13 | is_free_item | boolean | NO | NO | NEVER |
| order_items | 14 | promotion_type | text | YES | NO | NEVER |
| order_items | 15 | sort_order | integer | NO | NO | NEVER |
| order_items | 16 | created_at | timestamp with time zone | NO | NO | NEVER |
| order_items | 17 | share_id | uuid | YES | NO | NEVER |
| order_items | 18 | reseller_buyer_id | uuid | YES | NO | NEVER |
| order_items | 19 | reseller_profit_gbp | numeric | YES | NO | NEVER |
| order_items | 20 | seller_unit_price_gbp | numeric | YES | NO | NEVER |
| order_items | 21 | reseller_profit_unit_gbp | numeric | YES | NO | NEVER |
| order_status_history | 1 | id | uuid | NO | NO | NEVER |
| order_status_history | 2 | order_id | uuid | NO | NO | NEVER |
| order_status_history | 3 | status | text | NO | NO | NEVER |
| order_status_history | 4 | changed_by | uuid | YES | NO | NEVER |
| order_status_history | 5 | actor_type | text | YES | NO | NEVER |
| order_status_history | 6 | note | text | YES | NO | NEVER |
| order_status_history | 7 | metadata | jsonb | NO | NO | NEVER |
| order_status_history | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| orders | 1 | id | uuid | NO | NO | NEVER |
| orders | 2 | buyer_id | uuid | YES | NO | NEVER |
| orders | 3 | seller_id | uuid | NO | NO | NEVER |
| orders | 4 | product_id | uuid | YES | NO | NEVER |
| orders | 5 | product_price | numeric | NO | NO | NEVER |
| orders | 6 | platform_commission | numeric | NO | NO | NEVER |
| orders | 7 | seller_earnings | numeric | NO | NO | NEVER |
| orders | 8 | status | character varying | YES | NO | NEVER |
| orders | 9 | buyer_satisfied | boolean | YES | NO | NEVER |
| orders | 10 | satisfaction_confirmed_at | timestamp without time zone | YES | NO | NEVER |
| orders | 11 | dispute_reason | text | YES | NO | NEVER |
| orders | 12 | dispute_proof | jsonb | YES | NO | NEVER |
| orders | 13 | dispute_status | character varying | YES | NO | NEVER |
| orders | 14 | seller_warning_issued | boolean | YES | NO | NEVER |
| orders | 15 | seller_paid | boolean | YES | NO | NEVER |
| orders | 16 | shipping_tracking | character varying | YES | NO | NEVER |
| orders | 17 | delivered_at | timestamp without time zone | YES | NO | NEVER |
| orders | 18 | created_at | timestamp without time zone | YES | NO | NEVER |
| orders | 19 | updated_at | timestamp without time zone | YES | NO | NEVER |
| orders | 20 | shipped_at | timestamp without time zone | YES | NO | NEVER |
| orders | 21 | tracking_provided | boolean | YES | NO | NEVER |
| orders | 22 | tracking_provided_at | timestamp without time zone | YES | NO | NEVER |
| orders | 23 | seller_response_time_hours | integer | YES | NO | NEVER |
| orders | 24 | cancellation_reason | text | YES | NO | NEVER |
| orders | 25 | cancelled_by | character varying | YES | NO | NEVER |
| orders | 26 | is_featured_listing | boolean | YES | NO | NEVER |
| orders | 27 | featured_listing_fee | numeric | YES | NO | NEVER |
| orders | 28 | buyer_country | character varying | YES | NO | NEVER |
| orders | 29 | buyer_state | character varying | YES | NO | NEVER |
| orders | 30 | subtotal | numeric | YES | NO | NEVER |
| orders | 31 | tax_amount | numeric | YES | NO | NEVER |
| orders | 32 | tax_rate_applied | numeric | YES | NO | NEVER |
| orders | 33 | currency | character varying | YES | NO | NEVER |
| orders | 34 | exchange_rate | numeric | YES | NO | NEVER |
| orders | 35 | platform_earnings | numeric | YES | NO | NEVER |
| orders | 36 | seller_earnings_usd | numeric | YES | NO | NEVER |
| orders | 37 | base_price_local | numeric | YES | NO | NEVER |
| orders | 38 | total_price | numeric | YES | NO | NEVER |
| orders | 39 | carrier | character varying | YES | NO | NEVER |
| orders | 40 | tracking_number | character varying | YES | NO | NEVER |
| orders | 41 | estimated_delivery | date | YES | NO | NEVER |
| orders | 42 | current_location | character varying | YES | NO | NEVER |
| orders | 43 | last_tracking_update | timestamp without time zone | YES | NO | NEVER |
| orders | 44 | review_submitted | boolean | NO | NO | NEVER |
| orders | 45 | promotion_fee | numeric | NO | NO | NEVER |
| orders | 46 | promotion_id | uuid | YES | NO | NEVER |
| orders | 47 | shipping_full_name | text | YES | NO | NEVER |
| orders | 48 | shipping_phone | text | YES | NO | NEVER |
| orders | 49 | shipping_phone_country_code | text | YES | NO | NEVER |
| orders | 50 | shipping_address_full | text | YES | NO | NEVER |
| orders | 51 | shipping_country_code | text | YES | NO | NEVER |
| orders | 52 | shipping_country_name | text | YES | NO | NEVER |
| orders | 53 | shipping_state | text | YES | NO | NEVER |
| orders | 54 | shipping_city | text | YES | NO | NEVER |
| orders | 55 | shipping_postal_code | text | YES | NO | NEVER |
| orders | 56 | checkout_subtotal | numeric | YES | NO | NEVER |
| orders | 57 | checkout_shipping_fee | numeric | YES | NO | NEVER |
| orders | 58 | checkout_discount_amount | numeric | YES | NO | NEVER |
| orders | 59 | checkout_total_amount | numeric | YES | NO | NEVER |
| orders | 60 | checkout_currency | text | YES | NO | NEVER |
| orders | 61 | checkout_line_items | jsonb | YES | NO | NEVER |
| orders | 62 | quantity | integer | NO | NO | NEVER |
| orders | 63 | courier_name | text | YES | NO | NEVER |
| orders | 64 | buyer_confirmed_at | timestamp with time zone | YES | NO | NEVER |
| orders | 65 | auto_delivered_at | timestamp with time zone | YES | NO | NEVER |
| orders | 66 | cancelled_at | timestamp with time zone | YES | NO | NEVER |
| orders | 67 | return_reason | text | YES | NO | NEVER |
| orders | 68 | return_requested_at | timestamp with time zone | YES | NO | NEVER |
| orders | 69 | amount_gbp | numeric | YES | NO | NEVER |
| orders | 70 | amount_local | numeric | YES | NO | NEVER |
| orders | 71 | checkout_subtotal_gbp | numeric | YES | NO | NEVER |
| orders | 72 | checkout_shipping_fee_gbp | numeric | YES | NO | NEVER |
| orders | 73 | stripe_checkout_session_id | text | YES | NO | NEVER |
| orders | 74 | stripe_payment_intent_id | text | YES | NO | NEVER |
| orders | 75 | seller_base_gbp | numeric | YES | NO | NEVER |
| orders | 76 | buyer_charge_gbp | numeric | YES | NO | NEVER |
| orders | 77 | platform_commission_gbp | numeric | YES | NO | NEVER |
| orders | 78 | seller_net_pending_gbp | numeric | YES | NO | NEVER |
| orders | 79 | escrow_status | text | YES | NO | NEVER |
| orders | 80 | escrow_release_at | timestamp with time zone | YES | NO | NEVER |
| orders | 81 | escrow_released_at | timestamp with time zone | YES | NO | NEVER |
| orders | 82 | dispute_opened_at | timestamp with time zone | YES | NO | NEVER |
| orders | 83 | paid_at | timestamp with time zone | YES | NO | NEVER |
| orders | 84 | shipping_state_code | text | YES | NO | NEVER |
| orders | 85 | tax_ledger_applied | boolean | NO | NO | NEVER |
| orders | 86 | seller_amount_gbp | numeric | YES | NO | NEVER |
| orders | 87 | payment_approved_at | timestamp with time zone | YES | NO | NEVER |
| orders | 88 | payment_refunded_at | timestamp with time zone | YES | NO | NEVER |
| orders | 89 | payment_refund_reason | text | YES | NO | NEVER |
| orders | 90 | stripe_transfer_id | text | YES | NO | NEVER |
| orders | 91 | seller_payout_gbp | numeric | YES | NO | NEVER |
| orders | 92 | platform_retained_gbp | numeric | YES | NO | NEVER |
| orders | 93 | stripe_refund_id | text | YES | NO | NEVER |
| orders | 94 | stripe_fee_gbp | numeric | YES | NO | NEVER |
| orders | 95 | payment_split_gross | numeric | YES | NO | NEVER |
| orders | 96 | payment_split_tax | numeric | YES | NO | NEVER |
| orders | 97 | [long value redacted] | numeric | YES | NO | NEVER |
| orders | 98 | payment_split_seller_net | numeric | YES | NO | NEVER |
| orders | 99 | payment_split_currency | text | YES | NO | NEVER |
| orders | 100 | payment_split_tax_region | text | YES | NO | NEVER |
| orders | 101 | payment_split_verified_at | timestamp with time zone | YES | NO | NEVER |
| orders | 102 | stripe_tax_transfer_id | text | YES | NO | NEVER |
| orders | 103 | handling_time_days | integer | YES | NO | NEVER |
| orders | 104 | handling_deadline_at | timestamp with time zone | YES | NO | NEVER |
| orders | 105 | sla_refund_triggered_at | timestamp with time zone | YES | NO | NEVER |
| orders | 106 | wrong_item_dispute_at | timestamp with time zone | YES | NO | NEVER |
| orders | 107 | wrong_item_proof_url | text | YES | NO | NEVER |
| orders | 108 | governance_refund_reason | text | YES | NO | NEVER |
| orders | 109 | sla_reminder_sent_at | timestamp with time zone | YES | NO | NEVER |
| orders | 110 | payment_approval_one_off | boolean | NO | NO | NEVER |
| orders | 111 | seller_delivery_claimed_at | timestamp with time zone | YES | NO | NEVER |
| orders | 112 | order_origin | text | YES | NO | NEVER |
| orders | 113 | accepted_offer_id | uuid | YES | NO | NEVER |
| orders | 114 | buyer_address_id | uuid | YES | NO | NEVER |
| orders | 115 | shipping_method | text | YES | NO | NEVER |
| orders | 116 | tracking_carrier | text | YES | NO | NEVER |
| orders | 117 | order_note | text | YES | NO | NEVER |
| orders | 118 | billing_address_full | text | YES | NO | NEVER |
| orders | 119 | payment_method | text | YES | NO | NEVER |
| orders | 120 | seller_notes | text | YES | NO | NEVER |
| orders | 121 | order_timeline | jsonb | NO | NO | NEVER |
| orders | 122 | cancellation_requested_at | timestamp with time zone | YES | NO | NEVER |
| orders | 123 | cancellation_note | text | YES | NO | NEVER |
| orders | 124 | cancellation_status | text | YES | NO | NEVER |
| orders | 125 | cancellation_previous_status | text | YES | NO | NEVER |
| orders | 126 | cancellation_id | text | YES | NO | NEVER |
| orders | 127 | cancellation_reviewed_at | timestamp with time zone | YES | NO | NEVER |
| orders | 128 | cancellation_resolved_at | timestamp with time zone | YES | NO | NEVER |
| orders | 129 | [long value redacted] | text | YES | NO | NEVER |
| orders | 130 | cancellation_more_info_at | timestamp with time zone | YES | NO | NEVER |
| orders | 131 | cancellation_requested_by | text | YES | NO | NEVER |
| orders | 132 | guest_email | text | YES | NO | NEVER |
| orders | 133 | share_id | uuid | YES | NO | NEVER |
| orders | 134 | reseller_buyer_id | uuid | YES | NO | NEVER |
| orders | 135 | stripe_transfer_reversed_gbp | numeric | NO | NO | NEVER |
| orders | 136 | payout_frozen_at | timestamp with time zone | YES | NO | NEVER |
| orders | 137 | payout_frozen_by | uuid | YES | NO | NEVER |
| orders | 138 | payout_frozen_reason | text | YES | NO | NEVER |
| orders | 139 | payment_approved_by | uuid | YES | NO | NEVER |
| orders | 140 | payment_refunded_by | uuid | YES | NO | NEVER |
| otp_codes | 1 | id | uuid | NO | NO | NEVER |
| otp_codes | 2 | email | text | NO | NO | NEVER |
| otp_codes | 3 | code | text | NO | NO | NEVER |
| otp_codes | 4 | created_at | timestamp with time zone | NO | NO | NEVER |
| otp_codes | 5 | expires_at | timestamp with time zone | NO | NO | NEVER |
| otp_codes | 6 | purpose | text | NO | NO | NEVER |
| otp_codes | 7 | full_name | text | YES | NO | NEVER |
| otp_codes | 8 | code_hash | text | YES | NO | NEVER |
| otp_codes | 9 | attempt_count | integer | NO | NO | NEVER |
| paid_promotions | 1 | id | uuid | NO | NO | NEVER |
| paid_promotions | 2 | seller_id | uuid | NO | NO | NEVER |
| paid_promotions | 3 | promotion_type | text | NO | NO | NEVER |
| paid_promotions | 4 | bid_value | numeric | NO | NO | NEVER |
| paid_promotions | 5 | bid_type | text | NO | NO | NEVER |
| paid_promotions | 6 | media_url | text | YES | NO | NEVER |
| paid_promotions | 7 | selected_products | jsonb | NO | NO | NEVER |
| paid_promotions | 8 | status | text | NO | NO | NEVER |
| paid_promotions | 9 | total_sales | numeric | NO | NO | NEVER |
| paid_promotions | 10 | total_spend | numeric | NO | NO | NEVER |
| paid_promotions | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| paid_promotions | 12 | updated_at | timestamp with time zone | NO | NO | NEVER |
| payout_order_items | 1 | id | uuid | NO | NO | NEVER |
| payout_order_items | 2 | payout_id | uuid | NO | NO | NEVER |
| payout_order_items | 3 | order_id | uuid | NO | NO | NEVER |
| payout_order_items | 4 | order_amount | numeric | NO | NO | NEVER |
| payout_order_items | 5 | commission_taken | numeric | NO | NO | NEVER |
| payout_order_items | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| payout_schedule_settings | 1 | id | integer | NO | NO | NEVER |
| payout_schedule_settings | 2 | description | text | NO | NO | NEVER |
| payout_schedule_settings | 3 | days_of_week | ARRAY | NO | NO | NEVER |
| payout_schedule_settings | 4 | cutoff_time | text | NO | NO | NEVER |
| payout_schedule_settings | 5 | timezone | text | NO | NO | NEVER |
| payout_schedule_settings | 6 | updated_at | timestamp with time zone | NO | NO | NEVER |
| payout_schedule_settings | 7 | updated_by | uuid | YES | NO | NEVER |
| platform_settings | 1 | id | smallint | NO | NO | NEVER |
| platform_settings | 2 | stripe_fixed_fee_amount | numeric | NO | NO | NEVER |
| platform_settings | 3 | stripe_fixed_fee_currency | text | NO | NO | NEVER |
| platform_settings | 4 | stripe_percentage_fee | numeric | NO | NO | NEVER |
| platform_settings | 5 | international_buffer_percentage | numeric | NO | NO | NEVER |
| platform_settings | 6 | updated_at | timestamp with time zone | NO | NO | NEVER |
| platform_settings | 10 | hero_banner_image | text | YES | NO | NEVER |
| product_sales_90d | 1 | product_id | uuid | YES | NO | NEVER |
| product_sales_90d | 2 | units_sold_90d | integer | YES | NO | NEVER |
| products | 1 | id | uuid | NO | NO | NEVER |
| products | 2 | seller_id | uuid | NO | NO | NEVER |
| products | 3 | title | character varying | NO | NO | NEVER |
| products | 4 | description | text | NO | NO | NEVER |
| products | 5 | price | numeric | NO | NO | NEVER |
| products | 6 | images | jsonb | YES | NO | NEVER |
| products | 7 | category | character varying | YES | NO | NEVER |
| products | 8 | inventory | integer | YES | NO | NEVER |
| products | 9 | is_active | boolean | YES | NO | NEVER |
| products | 10 | created_at | timestamp without time zone | YES | NO | NEVER |
| products | 11 | delivery_time_days | integer | YES | NO | NEVER |
| products | 12 | tracking_number | character varying | YES | NO | NEVER |
| products | 13 | tracking_added_at | timestamp without time zone | YES | NO | NEVER |
| products | 14 | is_featured | boolean | YES | NO | NEVER |
| products | 15 | featured_until | timestamp without time zone | YES | NO | NEVER |
| products | 16 | violation_count | integer | YES | NO | NEVER |
| products | 17 | is_removed | boolean | YES | NO | NEVER |
| products | 18 | base_price_usd | numeric | YES | NO | NEVER |
| products | 19 | price_gbp | numeric | YES | NO | NEVER |
| products | 20 | price_eur | numeric | YES | NO | NEVER |
| products | 21 | search_rank | integer | YES | NO | NEVER |
| products | 22 | is_sponsored | boolean | YES | NO | NEVER |
| products | 23 | sponsored_type | character varying | YES | NO | NEVER |
| products | 24 | sponsored_until | timestamp without time zone | YES | NO | NEVER |
| products | 25 | ad_spend_total | numeric | YES | NO | NEVER |
| products | 27 | seller_ranking_score | double precision | YES | NO | NEVER |
| products | 28 | import_source | text | YES | NO | NEVER |
| products | 29 | supplier_product_id | text | YES | NO | NEVER |
| products | 30 | supplier_sku | text | YES | NO | NEVER |
| products | 31 | original_price | numeric | YES | NO | NEVER |
| products | 32 | platform_commission_percent | numeric | YES | NO | NEVER |
| products | 33 | platform_commission_amount | numeric | YES | NO | NEVER |
| products | 35 | video_url | text | YES | NO | NEVER |
| products | 36 | average_rating | numeric | YES | NO | NEVER |
| products | 37 | reviews_count | integer | YES | NO | NEVER |
| products | 39 | seller_listing_meta | jsonb | NO | NO | NEVER |
| products | 40 | supplier_option_groups | jsonb | YES | NO | NEVER |
| products | 41 | supplier_variants | jsonb | YES | NO | NEVER |
| products | 42 | short_description | text | YES | NO | NEVER |
| products | 43 | approval_status | text | NO | NO | NEVER |
| products | 44 | click_count | integer | NO | NO | NEVER |
| products | 45 | delivery_fees_by_country | jsonb | NO | NO | NEVER |
| products | 46 | delivery_times_by_country | jsonb | NO | NO | NEVER |
| products | 47 | handling_time_days | integer | YES | NO | NEVER |
| products | 48 | is_flash_deal | boolean | NO | NO | NEVER |
| products | 49 | flash_deal_discount_percent | numeric | YES | NO | NEVER |
| products | 50 | slug | text | YES | NO | NEVER |
| products | 51 | featured_order | integer | YES | NO | NEVER |
| products | 52 | tags | ARRAY | NO | NO | NEVER |
| products | 53 | tags_source | text | NO | NO | NEVER |
| products | 54 | search_tsv | tsvector | YES | NO | NEVER |
| profiles | 1 | id | uuid | NO | NO | NEVER |
| profiles | 2 | role | text | NO | NO | NEVER |
| profiles | 3 | created_at | timestamp with time zone | NO | NO | NEVER |
| profiles | 4 | updated_at | timestamp with time zone | NO | NO | NEVER |
| return_requests | 1 | id | uuid | NO | NO | NEVER |
| return_requests | 2 | order_id | uuid | NO | NO | NEVER |
| return_requests | 3 | buyer_id | uuid | NO | NO | NEVER |
| return_requests | 4 | seller_id | uuid | NO | NO | NEVER |
| return_requests | 5 | reason | text | NO | NO | NEVER |
| return_requests | 6 | status | text | NO | NO | NEVER |
| return_requests | 7 | requested_at | timestamp with time zone | NO | NO | NEVER |
| return_requests | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| return_requests | 9 | updated_at | timestamp with time zone | NO | NO | NEVER |
| return_requests | 10 | seller_return_full_name | text | YES | NO | NEVER |
| return_requests | 11 | seller_return_company_name | text | YES | NO | NEVER |
| return_requests | 12 | seller_return_country | text | YES | NO | NEVER |
| return_requests | 13 | seller_return_province | text | YES | NO | NEVER |
| return_requests | 14 | seller_return_city | text | YES | NO | NEVER |
| return_requests | 15 | seller_return_street_address | text | YES | NO | NEVER |
| return_requests | 16 | seller_return_phone | text | YES | NO | NEVER |
| return_requests | 17 | [long value redacted] | timestamp with time zone | YES | NO | NEVER |
| return_requests | 18 | seller_return_postal_code | text | YES | NO | NEVER |
| return_requests | 19 | seller_instruction_deadline_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 20 | auto_refund_triggered_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 21 | cooling_off_expires_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 22 | request_code | text | YES | NO | NEVER |
| return_requests | 23 | buyer_comment | text | YES | NO | NEVER |
| return_requests | 24 | buyer_photos | jsonb | NO | NO | NEVER |
| return_requests | 25 | items | jsonb | NO | NO | NEVER |
| return_requests | 26 | refund_amount | numeric | YES | NO | NEVER |
| return_requests | 27 | refund_method | text | YES | NO | NEVER |
| return_requests | 28 | refund_status | text | YES | NO | NEVER |
| return_requests | 29 | stripe_refund_id | text | YES | NO | NEVER |
| return_requests | 30 | processed_by | uuid | YES | NO | NEVER |
| return_requests | 31 | processed_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 32 | rejection_reason | text | YES | NO | NEVER |
| return_requests | 33 | admin_note | text | YES | NO | NEVER |
| return_requests | 34 | more_info_requested_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 35 | approved_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 36 | returned_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 37 | refunded_at | timestamp with time zone | YES | NO | NEVER |
| return_requests | 38 | return_by_date | timestamp with time zone | YES | NO | NEVER |
| return_requests | 39 | buyer_tracking_id | text | YES | NO | NEVER |
| return_requests | 40 | return_method | text | YES | NO | NEVER |
| return_requests | 41 | buyer_unboxing_video | text | YES | NO | NEVER |
| return_requests | 42 | seller_internal_notes | text | YES | NO | NEVER |
| return_requests | 43 | refund_decision | text | YES | NO | NEVER |
| return_requests | 44 | receipt_checklist | jsonb | NO | NO | NEVER |
| return_requests | 45 | courier_name | text | YES | NO | NEVER |
| return_requests | 46 | return_shipping_slip_url | text | YES | NO | NEVER |
| return_requests | 47 | seller_return_address_line2 | text | YES | NO | NEVER |
| return_requests | 48 | quality_defect | boolean | NO | NO | NEVER |
| reviews | 1 | id | uuid | NO | NO | NEVER |
| reviews | 2 | order_id | uuid | NO | NO | NEVER |
| reviews | 3 | product_id | uuid | NO | NO | NEVER |
| reviews | 4 | buyer_id | uuid | NO | NO | NEVER |
| reviews | 5 | seller_id | uuid | NO | NO | NEVER |
| reviews | 6 | rating | integer | YES | NO | NEVER |
| reviews | 7 | review_text | text | YES | NO | NEVER |
| reviews | 8 | images | jsonb | YES | NO | NEVER |
| reviews | 9 | video_url | character varying | YES | NO | NEVER |
| reviews | 10 | is_approved | boolean | YES | NO | NEVER |
| reviews | 11 | created_at | timestamp without time zone | YES | NO | NEVER |
| reviews | 12 | image_urls | jsonb | NO | NO | NEVER |
| reviews | 13 | video_urls | jsonb | NO | NO | NEVER |
| reviews | 14 | seller_reply_text | text | YES | NO | NEVER |
| reviews | 15 | seller_replied_at | timestamp with time zone | YES | NO | NEVER |
| reviews | 16 | seller_flagged | boolean | NO | NO | NEVER |
| reviews | 17 | seller_marked_helpful | boolean | NO | NO | NEVER |
| reviews | 18 | item_as_described_rating | integer | YES | NO | NEVER |
| reviews | 19 | communication_rating | integer | YES | NO | NEVER |
| reviews | 20 | shipping_speed_rating | integer | YES | NO | NEVER |
| reviews | 21 | shipping_charges_rating | integer | YES | NO | NEVER |
| reviews | 22 | customer_service_rating | integer | YES | NO | NEVER |
| reviews | 23 | moderation_status | text | NO | NO | NEVER |
| reviews | 24 | moderated_by | uuid | YES | NO | NEVER |
| reviews | 25 | moderated_at | timestamp with time zone | YES | NO | NEVER |
| reviews | 26 | rejection_reason | text | YES | NO | NEVER |
| search_logs | 1 | id | uuid | NO | NO | NEVER |
| search_logs | 2 | query | text | NO | NO | NEVER |
| search_logs | 3 | normalized_query | text | NO | NO | NEVER |
| search_logs | 4 | result_count | integer | NO | NO | NEVER |
| search_logs | 5 | user_id | uuid | YES | NO | NEVER |
| search_logs | 6 | session_id | text | YES | NO | NEVER |
| search_logs | 7 | clicked_product_id | uuid | YES | NO | NEVER |
| search_logs | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| search_logs | 9 | clicked_position | integer | YES | NO | NEVER |
| search_logs | 10 | corrected_query | text | YES | NO | NEVER |
| search_logs | 11 | event_type | text | YES | NO | NEVER |
| search_suggestion_blocklist | 1 | id | uuid | NO | NO | NEVER |
| search_suggestion_blocklist | 2 | term | text | NO | NO | NEVER |
| search_suggestion_blocklist | 3 | reason | text | YES | NO | NEVER |
| search_suggestion_blocklist | 4 | created_at | timestamp with time zone | NO | NO | NEVER |
| search_synonym_groups | 1 | id | uuid | NO | NO | NEVER |
| search_synonym_groups | 2 | terms | ARRAY | NO | NO | NEVER |
| search_synonym_groups | 3 | notes | text | YES | NO | NEVER |
| search_synonym_groups | 4 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_api_keys | 1 | id | uuid | NO | NO | NEVER |
| seller_api_keys | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_api_keys | 3 | name | text | NO | NO | NEVER |
| seller_api_keys | 4 | key_prefix | text | NO | NO | NEVER |
| seller_api_keys | 5 | key_hash | text | NO | NO | NEVER |
| seller_api_keys | 6 | status | text | NO | NO | NEVER |
| seller_api_keys | 7 | last_used_at | timestamp with time zone | YES | NO | NEVER |
| seller_api_keys | 8 | request_count | bigint | NO | NO | NEVER |
| seller_api_keys | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_api_keys | 10 | revoked_at | timestamp with time zone | YES | NO | NEVER |
| seller_api_keys | 11 | purpose | text | NO | NO | NEVER |
| seller_api_message_logs | 1 | id | uuid | NO | NO | NEVER |
| seller_api_message_logs | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_api_message_logs | 3 | api_key_id | uuid | YES | NO | NEVER |
| seller_api_message_logs | 4 | template_id | uuid | YES | NO | NEVER |
| seller_api_message_logs | 5 | customer_id | uuid | NO | NO | NEVER |
| seller_api_message_logs | 6 | order_id | uuid | YES | NO | NEVER |
| seller_api_message_logs | 7 | rendered_preview | text | YES | NO | NEVER |
| seller_api_message_logs | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_api_request_logs | 1 | id | uuid | NO | NO | NEVER |
| seller_api_request_logs | 2 | api_key_id | uuid | NO | NO | NEVER |
| seller_api_request_logs | 3 | seller_id | uuid | NO | NO | NEVER |
| seller_api_request_logs | 4 | method | text | NO | NO | NEVER |
| seller_api_request_logs | 5 | path | text | NO | NO | NEVER |
| seller_api_request_logs | 6 | status_code | integer | YES | NO | NEVER |
| seller_api_request_logs | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_coupon_redemptions | 1 | id | uuid | NO | NO | NEVER |
| seller_coupon_redemptions | 2 | coupon_id | uuid | NO | NO | NEVER |
| seller_coupon_redemptions | 3 | buyer_id | uuid | NO | NO | NEVER |
| seller_coupon_redemptions | 4 | order_id | uuid | YES | NO | NEVER |
| seller_coupon_redemptions | 5 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_coupon_redemptions | 6 | discount_amount_gbp | numeric | NO | NO | NEVER |
| seller_coupon_redemptions | 7 | order_total_gbp | numeric | NO | NO | NEVER |
| seller_coupons | 1 | id | uuid | NO | NO | NEVER |
| seller_coupons | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_coupons | 3 | name | text | NO | NO | NEVER |
| seller_coupons | 4 | code | text | NO | NO | NEVER |
| seller_coupons | 5 | description | text | YES | NO | NEVER |
| seller_coupons | 6 | discount_type | text | NO | NO | NEVER |
| seller_coupons | 7 | discount_value | numeric | NO | NO | NEVER |
| seller_coupons | 8 | max_discount | numeric | YES | NO | NEVER |
| seller_coupons | 9 | min_order_amount | numeric | YES | NO | NEVER |
| seller_coupons | 10 | max_order_amount | numeric | YES | NO | NEVER |
| seller_coupons | 11 | usage_limit | integer | YES | NO | NEVER |
| seller_coupons | 12 | usage_limit_per_customer | integer | YES | NO | NEVER |
| seller_coupons | 13 | first_order_only | boolean | NO | NO | NEVER |
| seller_coupons | 14 | starts_at | timestamp with time zone | YES | NO | NEVER |
| seller_coupons | 15 | ends_at | timestamp with time zone | YES | NO | NEVER |
| seller_coupons | 16 | timezone | text | NO | NO | NEVER |
| seller_coupons | 17 | status | text | NO | NO | NEVER |
| seller_coupons | 18 | applicable_to | text | NO | NO | NEVER |
| seller_coupons | 19 | product_ids | jsonb | NO | NO | NEVER |
| seller_coupons | 20 | category_names | jsonb | NO | NO | NEVER |
| seller_coupons | 21 | exclude_product_ids | jsonb | NO | NO | NEVER |
| seller_coupons | 22 | exclude_categories | jsonb | NO | NO | NEVER |
| seller_coupons | 23 | combine_with_others | boolean | NO | NO | NEVER |
| seller_coupons | 24 | auto_apply | boolean | NO | NO | NEVER |
| seller_coupons | 25 | show_on_store_page | boolean | NO | NO | NEVER |
| seller_coupons | 26 | highlight | boolean | NO | NO | NEVER |
| seller_coupons | 27 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_coupons | 28 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_customers | 1 | id | uuid | NO | NO | NEVER |
| seller_customers | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_customers | 3 | buyer_id | uuid | YES | NO | NEVER |
| seller_customers | 4 | full_name | text | NO | NO | NEVER |
| seller_customers | 5 | email | text | YES | NO | NEVER |
| seller_customers | 6 | phone | text | YES | NO | NEVER |
| seller_customers | 7 | country_code | text | YES | NO | NEVER |
| seller_customers | 8 | country_name | text | YES | NO | NEVER |
| seller_customers | 9 | city | text | YES | NO | NEVER |
| seller_customers | 10 | status | text | NO | NO | NEVER |
| seller_customers | 11 | notes | text | YES | NO | NEVER |
| seller_customers | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_customers | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_health_snapshots | 1 | id | uuid | NO | NO | NEVER |
| seller_health_snapshots | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_health_snapshots | 3 | snapshot_date | date | NO | NO | NEVER |
| seller_health_snapshots | 4 | overall_score | numeric | YES | NO | NEVER |
| seller_health_snapshots | 5 | total_rating | numeric | YES | NO | NEVER |
| seller_health_snapshots | 6 | total_reviews | integer | NO | NO | NEVER |
| seller_health_snapshots | 7 | order_defect_rate | numeric | YES | NO | NEVER |
| seller_health_snapshots | 8 | late_shipment_rate | numeric | YES | NO | NEVER |
| seller_health_snapshots | 9 | cancellation_rate | numeric | YES | NO | NEVER |
| seller_health_snapshots | 10 | response_rate | numeric | YES | NO | NEVER |
| seller_health_snapshots | 11 | return_rate | numeric | YES | NO | NEVER |
| seller_health_snapshots | 12 | snapshot_taken_at | timestamp with time zone | NO | NO | NEVER |
| seller_mcp_connections | 1 | id | uuid | NO | NO | NEVER |
| seller_mcp_connections | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_mcp_connections | 3 | api_key_id | uuid | NO | NO | NEVER |
| seller_mcp_connections | 4 | api_key_ciphertext | text | NO | NO | NEVER |
| seller_mcp_connections | 5 | client_id | text | NO | NO | NEVER |
| seller_mcp_connections | 6 | client_name | text | YES | NO | NEVER |
| seller_mcp_connections | 7 | scopes | ARRAY | NO | NO | NEVER |
| seller_mcp_connections | 8 | status | text | NO | NO | NEVER |
| seller_mcp_connections | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_mcp_connections | 10 | revoked_at | timestamp with time zone | YES | NO | NEVER |
| seller_mcp_connections | 11 | last_used_at | timestamp with time zone | YES | NO | NEVER |
| seller_message_templates | 1 | id | uuid | NO | NO | NEVER |
| seller_message_templates | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_message_templates | 3 | name | text | NO | NO | NEVER |
| seller_message_templates | 4 | body | text | NO | NO | NEVER |
| seller_message_templates | 5 | is_active | boolean | NO | NO | NEVER |
| seller_message_templates | 6 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_message_templates | 7 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_password_change_requests | 1 | id | uuid | NO | NO | NEVER |
| seller_password_change_requests | 2 | user_id | uuid | NO | NO | NEVER |
| seller_password_change_requests | 3 | session_id | uuid | YES | NO | NEVER |
| seller_password_change_requests | 4 | new_password_hash | text | NO | NO | NEVER |
| seller_password_change_requests | 5 | otp_hash | text | NO | NO | NEVER |
| seller_password_change_requests | 6 | otp_salt | text | NO | NO | NEVER |
| seller_password_change_requests | 7 | attempts | integer | NO | NO | NEVER |
| seller_password_change_requests | 8 | expires_at | timestamp with time zone | NO | NO | NEVER |
| seller_password_change_requests | 9 | resend_available_at | timestamp with time zone | NO | NO | NEVER |
| seller_password_change_requests | 10 | used_at | timestamp with time zone | YES | NO | NEVER |
| seller_password_change_requests | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_password_change_requests | 12 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_payouts | 1 | id | uuid | NO | NO | NEVER |
| seller_payouts | 2 | payout_code | text | NO | NO | NEVER |
| seller_payouts | 3 | seller_id | uuid | NO | NO | NEVER |
| seller_payouts | 4 | seller_user_id | uuid | YES | NO | NEVER |
| seller_payouts | 5 | period_start | timestamp with time zone | NO | NO | NEVER |
| seller_payouts | 6 | period_end | timestamp with time zone | NO | NO | NEVER |
| seller_payouts | 7 | gross_amount | numeric | NO | NO | NEVER |
| seller_payouts | 8 | commission_amount | numeric | NO | NO | NEVER |
| seller_payouts | 9 | commission_rate | numeric | NO | NO | NEVER |
| seller_payouts | 10 | processing_fees | numeric | NO | NO | NEVER |
| seller_payouts | 11 | deductions | jsonb | NO | NO | NEVER |
| seller_payouts | 12 | adjustments | numeric | NO | NO | NEVER |
| seller_payouts | 13 | net_amount | numeric | NO | NO | NEVER |
| seller_payouts | 14 | destination_method | text | YES | NO | NEVER |
| seller_payouts | 15 | bank_account_last4 | text | YES | NO | NEVER |
| seller_payouts | 16 | status | text | NO | NO | NEVER |
| seller_payouts | 17 | stripe_transfer_id | text | YES | NO | NEVER |
| seller_payouts | 18 | stripe_payout_id | text | YES | NO | NEVER |
| seller_payouts | 19 | failure_reason | text | YES | NO | NEVER |
| seller_payouts | 20 | processed_by | uuid | YES | NO | NEVER |
| seller_payouts | 21 | processed_at | timestamp with time zone | YES | NO | NEVER |
| seller_payouts | 22 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_payouts | 23 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_penalties | 1 | id | uuid | NO | NO | NEVER |
| seller_penalties | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_penalties | 3 | order_id | uuid | YES | NO | NEVER |
| seller_penalties | 4 | penalty_type | character varying | NO | NO | NEVER |
| seller_penalties | 5 | reason | text | NO | NO | NEVER |
| seller_penalties | 6 | amount | numeric | YES | NO | NEVER |
| seller_penalties | 7 | currency | character varying | YES | NO | NEVER |
| seller_penalties | 8 | is_paid | boolean | YES | NO | NEVER |
| seller_penalties | 9 | created_at | timestamp without time zone | YES | NO | NEVER |
| seller_penalties | 10 | resolved_at | timestamp without time zone | YES | NO | NEVER |
| seller_penalties | 11 | resolved_by | uuid | YES | NO | NEVER |
| seller_product_request_quotes | 1 | id | uuid | NO | NO | NEVER |
| seller_product_request_quotes | 2 | request_id | uuid | NO | NO | NEVER |
| seller_product_request_quotes | 3 | seller_id | uuid | NO | NO | NEVER |
| seller_product_request_quotes | 4 | unit_price_gbp | numeric | NO | NO | NEVER |
| seller_product_request_quotes | 5 | moq | integer | YES | NO | NEVER |
| seller_product_request_quotes | 6 | lead_time_days | integer | YES | NO | NEVER |
| seller_product_request_quotes | 7 | notes | text | YES | NO | NEVER |
| seller_product_request_quotes | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_product_request_quotes | 9 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_product_request_quotes | 10 | product_title | text | YES | NO | NEVER |
| seller_product_request_quotes | 11 | brand | text | YES | NO | NEVER |
| seller_product_request_quotes | 12 | model | text | YES | NO | NEVER |
| seller_product_request_quotes | 13 | product_condition | text | YES | NO | NEVER |
| seller_product_request_quotes | 14 | total_price_gbp | numeric | YES | NO | NEVER |
| seller_product_request_quotes | 15 | available_quantity | integer | YES | NO | NEVER |
| seller_product_request_quotes | 16 | processing_time | text | YES | NO | NEVER |
| seller_product_request_quotes | 17 | estimated_delivery | text | YES | NO | NEVER |
| seller_product_request_quotes | 18 | shipping_cost_gbp | numeric | YES | NO | NEVER |
| seller_product_request_quotes | 19 | delivery_method | text | YES | NO | NEVER |
| seller_product_request_quotes | 20 | warranty | text | YES | NO | NEVER |
| seller_product_request_quotes | 21 | return_policy | text | YES | NO | NEVER |
| seller_product_request_quotes | 22 | replacement_available | boolean | YES | NO | NEVER |
| seller_product_request_quotes | 23 | detailed_description | text | YES | NO | NEVER |
| seller_product_request_quotes | 24 | inclusions | text | YES | NO | NEVER |
| seller_product_request_quotes | 25 | product_images | jsonb | NO | NO | NEVER |
| seller_product_request_quotes | 26 | attachments | jsonb | NO | NO | NEVER |
| seller_product_request_quotes | 27 | message_to_buyer | text | YES | NO | NEVER |
| seller_product_request_quotes | 28 | quote_status | text | NO | NO | NEVER |
| seller_product_request_quotes | 29 | buyer_viewed_at | timestamp with time zone | YES | NO | NEVER |
| seller_product_request_quotes | 30 | buyer_decision_reason | text | YES | NO | NEVER |
| seller_product_request_quotes | 31 | accepted_at | timestamp with time zone | YES | NO | NEVER |
| seller_product_request_quotes | 32 | declined_at | timestamp with time zone | YES | NO | NEVER |
| seller_product_request_quotes | 33 | accepted_order_id | uuid | YES | NO | NEVER |
| seller_product_request_settings | 1 | seller_id | uuid | NO | NO | NEVER |
| seller_product_request_settings | 2 | notify_email | boolean | NO | NO | NEVER |
| seller_product_request_settings | 3 | notify_in_app | boolean | NO | NO | NEVER |
| seller_product_request_settings | 4 | auto_mark_in_review | boolean | NO | NO | NEVER |
| seller_product_request_settings | 5 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_product_request_settings | 6 | accept_requests | boolean | NO | NO | NEVER |
| seller_store_settings_edits | 1 | id | uuid | NO | NO | NEVER |
| seller_store_settings_edits | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_store_settings_edits | 3 | user_id | uuid | NO | NO | NEVER |
| seller_store_settings_edits | 4 | purpose | text | NO | NO | NEVER |
| seller_store_settings_edits | 5 | pending_changes | jsonb | NO | NO | NEVER |
| seller_store_settings_edits | 6 | otp_hash | text | NO | NO | NEVER |
| seller_store_settings_edits | 7 | otp_salt | text | NO | NO | NEVER |
| seller_store_settings_edits | 8 | expires_at | timestamp with time zone | NO | NO | NEVER |
| seller_store_settings_edits | 9 | resend_available_at | timestamp with time zone | NO | NO | NEVER |
| seller_store_settings_edits | 10 | attempts | integer | NO | NO | NEVER |
| seller_store_settings_edits | 11 | used_at | timestamp with time zone | YES | NO | NEVER |
| seller_store_settings_edits | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_store_settings_edits | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_support_messages | 1 | id | uuid | NO | NO | NEVER |
| seller_support_messages | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_support_messages | 3 | sender_role | text | NO | NO | NEVER |
| seller_support_messages | 4 | body | text | YES | NO | NEVER |
| seller_support_messages | 5 | image_path | text | YES | NO | NEVER |
| seller_support_messages | 6 | image_url | text | YES | NO | NEVER |
| seller_support_messages | 7 | video_path | text | YES | NO | NEVER |
| seller_support_messages | 8 | video_url | text | YES | NO | NEVER |
| seller_support_messages | 9 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_support_messages | 10 | file_path | text | YES | NO | NEVER |
| seller_support_messages | 11 | file_url | text | YES | NO | NEVER |
| seller_support_messages | 12 | file_name | text | YES | NO | NEVER |
| [long value redacted] | 1 | seller_id | uuid | NO | NO | NEVER |
| [long value redacted] | 2 | enabled | boolean | NO | NO | NEVER |
| [long value redacted] | 3 | frequency | text | NO | NO | NEVER |
| [long value redacted] | 4 | day_of_week | text | NO | NO | NEVER |
| [long value redacted] | 5 | minimum_balance | numeric | NO | NO | NEVER |
| [long value redacted] | 6 | updated_at | timestamp with time zone | NO | NO | NEVER |
| [long value redacted] | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_wallet_transactions | 1 | id | uuid | NO | NO | NEVER |
| seller_wallet_transactions | 2 | seller_id | uuid | NO | NO | NEVER |
| seller_wallet_transactions | 3 | type | text | NO | NO | NEVER |
| seller_wallet_transactions | 4 | amount | numeric | NO | NO | NEVER |
| seller_wallet_transactions | 5 | balance_after | numeric | NO | NO | NEVER |
| seller_wallet_transactions | 6 | related_payout_id | uuid | YES | NO | NEVER |
| seller_wallet_transactions | 7 | related_order_id | uuid | YES | NO | NEVER |
| seller_wallet_transactions | 8 | description | text | YES | NO | NEVER |
| seller_wallet_transactions | 9 | metadata | jsonb | NO | NO | NEVER |
| seller_wallet_transactions | 10 | idempotency_key | text | YES | NO | NEVER |
| seller_wallet_transactions | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_wallet_transactions | 12 | status | text | NO | NO | NEVER |
| seller_wallet_transactions | 13 | related_campaign_id | uuid | YES | NO | NEVER |
| seller_wallet_transactions | 14 | stripe_transfer_id | text | YES | NO | NEVER |
| seller_wallet_transactions | 15 | stripe_payout_id | text | YES | NO | NEVER |
| seller_wallet_transactions | 16 | stripe_payment_intent_id | text | YES | NO | NEVER |
| seller_wallet_transactions | 17 | stripe_checkout_session_id | text | YES | NO | NEVER |
| seller_wallets | 1 | seller_id | uuid | NO | NO | NEVER |
| seller_wallets | 2 | pending_balance | numeric | NO | NO | NEVER |
| seller_wallets | 3 | available_balance | numeric | NO | NO | NEVER |
| seller_wallets | 4 | wallet_status | text | NO | NO | NEVER |
| seller_wallets | 5 | frozen_at | timestamp with time zone | YES | NO | NEVER |
| seller_wallets | 6 | frozen_reason | text | YES | NO | NEVER |
| seller_wallets | 7 | updated_at | timestamp with time zone | NO | NO | NEVER |
| seller_wallets | 8 | created_at | timestamp with time zone | NO | NO | NEVER |
| seller_wallets | 9 | total_earned | numeric | NO | NO | NEVER |
| seller_wallets | 10 | total_withdrawn | numeric | NO | NO | NEVER |
| seller_wallets | 11 | currency | text | NO | NO | NEVER |
| sellers | 1 | id | uuid | NO | NO | NEVER |
| sellers | 2 | user_id | uuid | NO | NO | NEVER |
| sellers | 3 | display_name | text | YES | NO | NEVER |
| sellers | 4 | store_name | text | YES | NO | NEVER |
| sellers | 5 | store_slug | text | YES | NO | NEVER |
| sellers | 6 | is_active | boolean | NO | NO | NEVER |
| sellers | 7 | seller_status | text | YES | NO | NEVER |
| sellers | 8 | ad_wallet_balance | numeric | NO | NO | NEVER |
| sellers | 9 | payout_balance | numeric | NO | NO | NEVER |
| sellers | 10 | total_products | integer | NO | NO | NEVER |
| sellers | 11 | total_orders | integer | NO | NO | NEVER |
| sellers | 12 | total_customers | integer | NO | NO | NEVER |
| sellers | 13 | total_sales | numeric | NO | NO | NEVER |
| sellers | 14 | total_profit | numeric | NO | NO | NEVER |
| sellers | 15 | avg_order_value | numeric | NO | NO | NEVER |
| sellers | 16 | vat_collected | numeric | NO | NO | NEVER |
| sellers | 17 | commission_paid | numeric | NO | NO | NEVER |
| sellers | 18 | performance_score | numeric | YES | NO | NEVER |
| sellers | 19 | performance_metrics | jsonb | NO | NO | NEVER |
| sellers | 20 | sales_channel_breakdown | jsonb | NO | NO | NEVER |
| sellers | 21 | last_order_at | timestamp with time zone | YES | NO | NEVER |
| sellers | 22 | created_at | timestamp with time zone | NO | NO | NEVER |
| sellers | 23 | updated_at | timestamp with time zone | NO | NO | NEVER |
| sellers | 24 | email | text | YES | NO | NEVER |
| sellers | 25 | full_name | text | YES | NO | NEVER |
| sellers | 26 | password_hash | text | YES | NO | NEVER |
| sellers | 27 | business_country_code | text | YES | NO | NEVER |
| sellers | 28 | business_country_name | text | YES | NO | NEVER |
| sellers | 29 | business_region_code | text | YES | NO | NEVER |
| sellers | 30 | business_region_name | text | YES | NO | NEVER |
| sellers | 31 | business_type | text | YES | NO | NEVER |
| sellers | 32 | registered_business_name | text | YES | NO | NEVER |
| sellers | 33 | onboarding_agreed_at | timestamp with time zone | YES | NO | NEVER |
| sellers | 34 | company_registration_number | text | YES | NO | NEVER |
| sellers | 35 | business_address_country_code | text | YES | NO | NEVER |
| sellers | 36 | business_address_country_name | text | YES | NO | NEVER |
| sellers | 37 | business_address_postal_code | text | YES | NO | NEVER |
| sellers | 38 | business_address_line_1 | text | YES | NO | NEVER |
| sellers | 39 | business_address_line_2 | text | YES | NO | NEVER |
| sellers | 40 | business_address_city | text | YES | NO | NEVER |
| sellers | 41 | business_address_state_region | text | YES | NO | NEVER |
| sellers | 42 | verification_phone_number | text | YES | NO | NEVER |
| sellers | 43 | contact_first_name | text | YES | NO | NEVER |
| sellers | 44 | contact_middle_names | text | YES | NO | NEVER |
| sellers | 45 | contact_last_name | text | YES | NO | NEVER |
| sellers | 46 | [long value redacted] | text | YES | NO | NEVER |
| sellers | 47 | [long value redacted] | text | YES | NO | NEVER |
| sellers | 48 | contact_birth_country_code | text | YES | NO | NEVER |
| sellers | 49 | contact_birth_country_name | text | YES | NO | NEVER |
| sellers | 50 | contact_birth_month | smallint | YES | NO | NEVER |
| sellers | 51 | contact_birth_day | smallint | YES | NO | NEVER |
| sellers | 52 | contact_birth_year | smallint | YES | NO | NEVER |
| sellers | 53 | store_brand_name | text | YES | NO | NEVER |
| sellers | 54 | store_main_category | text | YES | NO | NEVER |
| sellers | 55 | store_fulfillment_type | text | YES | NO | NEVER |
| sellers | 56 | identity_proof_doc_type | text | YES | NO | NEVER |
| sellers | 57 | id_proof_url | text | YES | NO | NEVER |
| sellers | 58 | id_proof_back_url | text | YES | NO | NEVER |
| sellers | 59 | address_proof_doc_type | text | YES | NO | NEVER |
| sellers | 60 | address_proof_url | text | YES | NO | NEVER |
| sellers | 61 | selfie_with_document_url | text | YES | NO | NEVER |
| sellers | 62 | verification_submitted_at | timestamp with time zone | YES | NO | NEVER |
| sellers | 63 | business_country_profile | jsonb | NO | NO | NEVER |
| sellers | 64 | business_info_terms_accepted_at | timestamp with time zone | YES | NO | NEVER |
| sellers | 65 | is_phone_verified | boolean | NO | NO | NEVER |
| sellers | 66 | stripe_connect_account_id | text | YES | NO | NEVER |
| sellers | 67 | bank_account_holder_name | text | YES | NO | NEVER |
| sellers | 68 | bank_name | text | YES | NO | NEVER |
| sellers | 69 | bank_account_last4 | text | YES | NO | NEVER |
| sellers | 70 | bank_routing_last4 | text | YES | NO | NEVER |
| sellers | 71 | admin_approval_status | text | NO | NO | NEVER |
| sellers | 72 | stripe_verification_status | text | NO | NO | NEVER |
| sellers | 73 | stripe_charges_enabled | boolean | NO | NO | NEVER |
| sellers | 74 | stripe_onboarding_submitted_at | timestamp with time zone | YES | NO | NEVER |
| sellers | 75 | [long value redacted] | text | YES | NO | NEVER |
| sellers | 76 | listing_shipping_defaults | jsonb | NO | NO | NEVER |
| sellers | 77 | allow_buyer_offers | boolean | NO | NO | NEVER |
| sellers | 78 | return_address | jsonb | YES | NO | NEVER |
| sellers | 79 | store_logo_url | text | YES | NO | NEVER |
| sellers | 80 | store_logo_path | text | YES | NO | NEVER |
| sellers | 81 | store_description | text | YES | NO | NEVER |
| sellers | 82 | store_website | text | YES | NO | NEVER |
| sellers | 83 | contact_email | text | YES | NO | NEVER |
| sellers | 84 | contact_phone | text | YES | NO | NEVER |
| sellers | 85 | customer_support_email | text | YES | NO | NEVER |
| sellers | 86 | customer_support_phone | text | YES | NO | NEVER |
| sellers | 87 | return_policy | text | YES | NO | NEVER |
| sellers | 88 | shipping_policy | text | YES | NO | NEVER |
| sellers | 89 | privacy_policy | text | YES | NO | NEVER |
| sellers | 90 | seller_tier | text | NO | NO | NEVER |
| sellers | 91 | sla_shipping_hours | integer | NO | NO | NEVER |
| sellers | 92 | store_banner_url | text | YES | NO | NEVER |
| sellers | 93 | store_banner_path | text | YES | NO | NEVER |
| sellers | 94 | store_theme_id | text | NO | NO | NEVER |
| sellers | 95 | store_primary_color | text | NO | NO | NEVER |
| sellers | 96 | store_secondary_color | text | NO | NO | NEVER |
| sellers | 97 | store_about_text | text | YES | NO | NEVER |
| sellers | 98 | store_contact_phone | text | YES | NO | NEVER |
| sellers | 99 | store_contact_email | text | YES | NO | NEVER |
| sellers | 100 | store_contact_whatsapp | text | YES | NO | NEVER |
| sellers | 101 | store_facebook_url | text | YES | NO | NEVER |
| sellers | 102 | store_instagram_url | text | YES | NO | NEVER |
| sellers | 103 | store_section_order | jsonb | NO | NO | NEVER |
| sellers | 104 | seo_meta_title | text | YES | NO | NEVER |
| sellers | 105 | seo_meta_description | text | YES | NO | NEVER |
| sellers | 106 | seo_social_image_url | text | YES | NO | NEVER |
| sellers | 107 | seo_social_image_path | text | YES | NO | NEVER |
| sellers | 108 | seo_google_verification_code | text | YES | NO | NEVER |
| sellers | 109 | seo_google_analytics_id | text | YES | NO | NEVER |
| sellers | 110 | store_background_color | text | YES | NO | NEVER |
| sellers | 111 | store_banner_focal_point | text | YES | NO | NEVER |
| sellers | 112 | store_banner_height_scale | double precision | YES | NO | NEVER |
| sellers | 113 | store_logo_size | integer | YES | NO | NEVER |
| sellers | 114 | store_banner_position_desktop | jsonb | YES | NO | NEVER |
| sellers | 115 | store_banner_position_mobile | jsonb | YES | NO | NEVER |
| sellers | 116 | store_logo_position_desktop | jsonb | YES | NO | NEVER |
| sellers | 117 | store_logo_position_mobile | jsonb | YES | NO | NEVER |
| sellers | 118 | store_theme_colors | jsonb | YES | NO | NEVER |
| sellers | 119 | store_layout | jsonb | YES | NO | NEVER |
| sellers | 120 | store_name_change_count | integer | NO | NO | NEVER |
| sellers | 121 | store_banners | jsonb | NO | NO | NEVER |
| sellers | 122 | store_banner_slide_seconds | integer | NO | NO | NEVER |
| shipment_trackings | 1 | id | uuid | NO | NO | NEVER |
| shipment_trackings | 2 | tracking_number | text | NO | NO | NEVER |
| shipment_trackings | 3 | order_id | uuid | YES | NO | NEVER |
| shipment_trackings | 4 | carrier | text | YES | NO | NEVER |
| shipment_trackings | 5 | status | text | NO | NO | NEVER |
| shipment_trackings | 6 | checkpoints | jsonb | NO | NO | NEVER |
| shipment_trackings | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| shipment_trackings | 8 | updated_at | timestamp with time zone | NO | NO | NEVER |
| site_visitor_sessions | 1 | visitor_key | text | NO | NO | NEVER |
| site_visitor_sessions | 2 | user_id | uuid | YES | NO | NEVER |
| site_visitor_sessions | 3 | is_guest | boolean | NO | NO | NEVER |
| site_visitor_sessions | 4 | session_date | date | NO | NO | NEVER |
| site_visitor_sessions | 5 | created_at | timestamp with time zone | NO | NO | NEVER |
| site_visitor_sessions | 6 | ip_address | text | YES | NO | NEVER |
| site_visitor_sessions | 7 | country_code | text | YES | NO | NEVER |
| stripe_webhook_events | 1 | id | uuid | NO | NO | NEVER |
| stripe_webhook_events | 2 | stripe_event_id | text | NO | NO | NEVER |
| stripe_webhook_events | 3 | event_type | text | NO | NO | NEVER |
| stripe_webhook_events | 4 | livemode | boolean | NO | NO | NEVER |
| stripe_webhook_events | 5 | status | text | NO | NO | NEVER |
| stripe_webhook_events | 6 | attempt_count | integer | NO | NO | NEVER |
| stripe_webhook_events | 7 | last_error | text | YES | NO | NEVER |
| stripe_webhook_events | 8 | result_json | jsonb | YES | NO | NEVER |
| stripe_webhook_events | 9 | payload | jsonb | YES | NO | NEVER |
| stripe_webhook_events | 10 | received_at | timestamp with time zone | NO | NO | NEVER |
| stripe_webhook_events | 11 | processing_started_at | timestamp with time zone | YES | NO | NEVER |
| stripe_webhook_events | 12 | processed_at | timestamp with time zone | YES | NO | NEVER |
| stripe_webhook_events | 13 | updated_at | timestamp with time zone | NO | NO | NEVER |
| tax_rates | 1 | id | bigint | NO | YES | NEVER |
| tax_rates | 2 | country_code | text | NO | NO | NEVER |
| tax_rates | 3 | state_code | text | YES | NO | NEVER |
| tax_rates | 4 | state_name | text | YES | NO | NEVER |
| tax_rates | 5 | tax_rate | numeric | NO | NO | NEVER |
| tax_rates | 6 | updated_at | timestamp with time zone | NO | NO | NEVER |
| tracking_events | 1 | id | uuid | NO | NO | NEVER |
| tracking_events | 2 | order_id | uuid | NO | NO | NEVER |
| tracking_events | 3 | carrier | character varying | NO | NO | NEVER |
| tracking_events | 4 | tracking_number | character varying | NO | NO | NEVER |
| tracking_events | 5 | status | character varying | NO | NO | NEVER |
| tracking_events | 6 | location | character varying | YES | NO | NEVER |
| tracking_events | 7 | description | text | YES | NO | NEVER |
| tracking_events | 8 | event_time | timestamp without time zone | YES | NO | NEVER |
| tracking_events | 9 | created_at | timestamp without time zone | YES | NO | NEVER |
| tracking_verifications | 1 | id | uuid | NO | NO | NEVER |
| tracking_verifications | 2 | order_id | uuid | NO | NO | NEVER |
| tracking_verifications | 3 | seller_id | uuid | NO | NO | NEVER |
| tracking_verifications | 4 | tracking_number | text | NO | NO | NEVER |
| tracking_verifications | 5 | courier_name | text | YES | NO | NEVER |
| tracking_verifications | 6 | status | text | NO | NO | NEVER |
| tracking_verifications | 7 | verified_by | uuid | YES | NO | NEVER |
| tracking_verifications | 8 | verified_at | timestamp with time zone | YES | NO | NEVER |
| tracking_verifications | 9 | notes | text | YES | NO | NEVER |
| tracking_verifications | 10 | created_at | timestamp with time zone | NO | NO | NEVER |
| us_states | 1 | code | character varying | NO | NO | NEVER |
| us_states | 2 | name | character varying | NO | NO | NEVER |
| us_states | 3 | sales_tax_rate | numeric | NO | NO | NEVER |
| us_states | 4 | has_nexus | boolean | YES | NO | NEVER |
| user_oauth_connections | 1 | id | uuid | NO | NO | NEVER |
| user_oauth_connections | 2 | user_id | uuid | NO | NO | NEVER |
| user_oauth_connections | 3 | provider | text | NO | NO | NEVER |
| user_oauth_connections | 4 | provider_user_id | text | YES | NO | NEVER |
| user_oauth_connections | 5 | email | text | YES | NO | NEVER |
| user_oauth_connections | 6 | connected_at | timestamp with time zone | NO | NO | NEVER |
| user_security_activity | 1 | id | uuid | NO | NO | NEVER |
| user_security_activity | 2 | user_id | uuid | NO | NO | NEVER |
| user_security_activity | 3 | session_id | uuid | YES | NO | NEVER |
| user_security_activity | 4 | event_type | text | NO | NO | NEVER |
| user_security_activity | 5 | description | text | NO | NO | NEVER |
| user_security_activity | 6 | ip_address | text | YES | NO | NEVER |
| user_security_activity | 7 | city | text | YES | NO | NEVER |
| user_security_activity | 8 | country | text | YES | NO | NEVER |
| user_security_activity | 9 | country_code | text | YES | NO | NEVER |
| user_security_activity | 10 | user_agent | text | YES | NO | NEVER |
| user_security_activity | 11 | metadata | jsonb | NO | NO | NEVER |
| user_security_activity | 12 | created_at | timestamp with time zone | NO | NO | NEVER |
| user_security_codes | 1 | id | uuid | NO | NO | NEVER |
| user_security_codes | 2 | user_id | uuid | NO | NO | NEVER |
| user_security_codes | 3 | purpose | text | NO | NO | NEVER |
| user_security_codes | 4 | code_hash | text | NO | NO | NEVER |
| user_security_codes | 5 | expires_at | timestamp with time zone | NO | NO | NEVER |
| user_security_codes | 6 | consumed_at | timestamp with time zone | YES | NO | NEVER |
| user_security_codes | 7 | created_at | timestamp with time zone | NO | NO | NEVER |
| user_security_codes | 8 | attempt_count | integer | NO | NO | NEVER |
| user_security_codes | 9 | locked_until | timestamp with time zone | YES | NO | NEVER |
| user_security_codes | 10 | meta | jsonb | NO | NO | NEVER |
| user_sessions | 1 | id | uuid | NO | NO | NEVER |
| user_sessions | 2 | user_id | uuid | NO | NO | NEVER |
| user_sessions | 3 | device_label | text | NO | NO | NEVER |
| user_sessions | 4 | browser | text | YES | NO | NEVER |
| user_sessions | 5 | os | text | YES | NO | NEVER |
| user_sessions | 6 | ip_address | text | YES | NO | NEVER |
| user_sessions | 7 | location_label | text | YES | NO | NEVER |
| user_sessions | 8 | user_agent | text | YES | NO | NEVER |
| user_sessions | 9 | is_revoked | boolean | NO | NO | NEVER |
| user_sessions | 10 | last_active_at | timestamp with time zone | NO | NO | NEVER |
| user_sessions | 11 | created_at | timestamp with time zone | NO | NO | NEVER |
| user_sessions | 12 | revoked_at | timestamp with time zone | YES | NO | NEVER |
| user_sessions | 13 | device_fingerprint | text | YES | NO | NEVER |
| user_sessions | 14 | is_original_device | boolean | NO | NO | NEVER |
| user_sessions | 15 | status | text | NO | NO | NEVER |
| user_sessions | 16 | city | text | YES | NO | NEVER |
| user_sessions | 17 | country | text | YES | NO | NEVER |
| user_sessions | 18 | app_or_browser | text | YES | NO | NEVER |
| user_sessions | 19 | os_version | text | YES | NO | NEVER |
| user_sessions | 20 | country_code | text | YES | NO | NEVER |
| users | 1 | id | uuid | NO | NO | NEVER |
| users | 2 | email | character varying | NO | NO | NEVER |
| users | 3 | password | character varying | NO | NO | NEVER |
| users | 4 | role | character varying | YES | NO | NEVER |
| users | 5 | seller_status | character varying | YES | NO | NEVER |
| users | 6 | identity_verified | boolean | YES | NO | NEVER |
| users | 7 | identity_documents | jsonb | YES | NO | NEVER |
| users | 8 | seller_application_data | jsonb | YES | NO | NEVER |
| users | 9 | approved_by | uuid | YES | NO | NEVER |
| users | 10 | approved_at | timestamp without time zone | YES | NO | NEVER |
| users | 11 | warnings | integer | YES | NO | NEVER |
| users | 12 | is_suspended | boolean | YES | NO | NEVER |
| users | 13 | created_at | timestamp without time zone | YES | NO | NEVER |
| users | 14 | updated_at | timestamp without time zone | YES | NO | NEVER |
| users | 15 | seller_rating | numeric | YES | NO | NEVER |
| users | 16 | response_rating | numeric | YES | NO | NEVER |
| users | 17 | total_sales | integer | YES | NO | NEVER |
| users | 18 | total_complaints | integer | YES | NO | NEVER |
| users | 19 | cancellation_count | integer | YES | NO | NEVER |
| users | 20 | agreement_signed | boolean | YES | NO | NEVER |
| users | 21 | agreement_signed_at | timestamp without time zone | YES | NO | NEVER |
| users | 22 | is_shadow_banned | boolean | YES | NO | NEVER |
| users | 23 | payment_hold_until | timestamp without time zone | YES | NO | NEVER |
| users | 24 | fines_owed | numeric | YES | NO | NEVER |
| users | 25 | subscription_plan | character varying | YES | NO | NEVER |
| users | 26 | search_ranking | integer | YES | NO | NEVER |
| users | 27 | country_code | character varying | YES | NO | NEVER |
| users | 28 | state_code | character varying | YES | NO | NEVER |
| users | 29 | currency | character varying | YES | NO | NEVER |
| users | 30 | tax_rate | numeric | YES | NO | NEVER |
| users | 31 | country_selected_at | timestamp without time zone | YES | NO | NEVER |
| users | 32 | ranking_score | integer | YES | NO | NEVER |
| users | 33 | is_top_seller | boolean | YES | NO | NEVER |
| users | 34 | platform_tier | character varying | YES | NO | NEVER |
| users | 35 | stripe_customer_id | character varying | YES | NO | NEVER |
| users | 36 | ad_billing_method | character varying | YES | NO | NEVER |
| users | 37 | ad_balance | numeric | YES | NO | NEVER |
| users | 38 | ad_wallet_balance | numeric | NO | NO | NEVER |
| users | 39 | full_name | text | YES | NO | NEVER |
| users | 40 | email_verified | boolean | NO | NO | NEVER |
| users | 41 | suspension_reason | text | YES | NO | NEVER |
| users | 42 | suspended_at | timestamp with time zone | YES | NO | NEVER |
| users | 43 | agreement_reaccept_required | boolean | NO | NO | NEVER |
| users | 44 | avatar_url | text | YES | NO | NEVER |
| users | 45 | phone | text | YES | NO | NEVER |
| users | 46 | date_of_birth | date | YES | NO | NEVER |
| users | 47 | gender | text | YES | NO | NEVER |
| users | 48 | bio | text | YES | NO | NEVER |
| users | 49 | preferred_language | text | NO | NO | NEVER |
| users | 50 | password_changed_at | timestamp with time zone | YES | NO | NEVER |
| users | 51 | two_factor_enabled | boolean | NO | NO | NEVER |
| users | 52 | two_factor_method | text | YES | NO | NEVER |
| users | 53 | two_factor_secret | text | YES | NO | NEVER |
| users | 54 | two_factor_pending_secret | text | YES | NO | NEVER |
| users | 55 | two_factor_pending_method | text | YES | NO | NEVER |
| users | 56 | deleted_at | timestamp with time zone | YES | NO | NEVER |
| users | 57 | notification_preferences | jsonb | NO | NO | NEVER |
| users | 58 | original_device_fingerprint | text | YES | NO | NEVER |

## Public constraints

| Table | Name | Type | Definition | References | On delete |
| --- | --- | --- | --- | --- | --- |
| accepted_offers | accepted_offers_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| accepted_offers | accepted_offers_offer_id_fkey | FOREIGN KEY | FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE | public.offers | CASCADE |
| accepted_offers | accepted_offers_offer_id_key | UNIQUE | UNIQUE (offer_id) |  | NO ACTION |
| accepted_offers | accepted_offers_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL | public.orders | SET NULL |
| accepted_offers | accepted_offers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| accepted_offers | accepted_offers_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| accepted_offers | accepted_offers_quantity_check | CHECK | CHECK (quantity >= 1) |  | NO ACTION |
| accepted_offers | accepted_offers_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| admin_audit_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (actor_user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| admin_audit_logs | admin_audit_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| admin_audit_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (target_admin_id) REFERENCES admins(id) ON DELETE SET NULL | public.admins | SET NULL |
| admins | admins_email_key | UNIQUE | UNIQUE (email) |  | NO ACTION |
| admins | admins_invite_status_check | CHECK | CHECK (invite_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| admins | admins_invited_by_user_id_fkey | FOREIGN KEY | FOREIGN KEY (invited_by_user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| admins | admins_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| admins | admins_role_check | CHECK | CHECK (role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| admins | admins_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| admins | admins_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| admins | admins_user_id_key | UNIQUE | UNIQUE (user_id) |  | NO ACTION |
| agreement_acceptances | [long value redacted] | CHECK | CHECK (acceptance_method = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| agreement_acceptances | [long value redacted] | FOREIGN KEY | FOREIGN KEY (agreement_version_id) REFERENCES agreement_versions(id) ON DELETE CASCADE | public.agreement_versions | CASCADE |
| agreement_acceptances | agreement_acceptances_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| agreement_acceptances | [long value redacted] | CHECK | CHECK (role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| agreement_acceptances | [long value redacted] | UNIQUE | UNIQUE (user_id, agreement_version_id) |  | NO ACTION |
| agreement_acceptances | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| agreement_templates | [long value redacted] | CHECK | CHECK (audience = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| agreement_templates | agreement_templates_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| agreement_templates | agreement_templates_slug_key | UNIQUE | UNIQUE (slug) |  | NO ACTION |
| agreement_versions | agreement_versions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| agreement_versions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (published_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| agreement_versions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (template_id) REFERENCES agreement_templates(id) ON DELETE CASCADE | public.agreement_templates | CASCADE |
| agreement_versions | [long value redacted] | UNIQUE | UNIQUE (template_id, version_number) |  | NO ACTION |
| blog_posts | blog_posts_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| blog_posts | blog_posts_slug_key | UNIQUE | UNIQUE (slug) |  | NO ACTION |
| brand_approval_requests | brand_approval_requests_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| brand_approval_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| brand_approval_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| brand_approval_requests | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_addresses | buyer_addresses_icon_type_check | CHECK | CHECK (icon_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_addresses | buyer_addresses_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_addresses | buyer_addresses_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_cart_items | buyer_cart_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_cart_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| buyer_cart_items | buyer_cart_items_quantity_check | CHECK | CHECK (quantity > 0) |  | NO ACTION |
| buyer_cart_items | buyer_cart_items_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_cart_items | [long value redacted] | UNIQUE | UNIQUE (user_id, product_id, variant_key) |  | NO ACTION |
| buyer_deal_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (buyer_user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| buyer_deal_requests | buyer_deal_requests_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_deal_requests | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_engagement_items | [long value redacted] | CHECK | CHECK (kind = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_engagement_items | buyer_engagement_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_engagement_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| buyer_engagement_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_engagement_items | [long value redacted] | UNIQUE | UNIQUE (user_id, product_id, kind, variant_key) |  | NO ACTION |
| [long value redacted] | [long value redacted] | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| [long value redacted] | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| [long value redacted] | [long value redacted] | FOREIGN KEY | FOREIGN KEY (quote_id) REFERENCES seller_product_request_quotes(id) ON DELETE CASCADE | public.seller_product_request_quotes | CASCADE |
| [long value redacted] | [long value redacted] | FOREIGN KEY | FOREIGN KEY (request_id) REFERENCES buyer_product_requests(id) ON DELETE CASCADE | public.buyer_product_requests | CASCADE |
| [long value redacted] | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_product_requests | buyer_product_requests_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_product_requests | [long value redacted] | CHECK | CHECK (quantity > 0) |  | NO ACTION |
| buyer_product_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (related_order_id) REFERENCES orders(id) ON DELETE SET NULL | public.orders | SET NULL |
| buyer_product_requests | [long value redacted] | UNIQUE | UNIQUE (request_code) |  | NO ACTION |
| buyer_product_requests | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_product_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_stats | buyer_stats_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) | public.users | NO ACTION |
| buyer_stats | buyer_stats_buyer_id_key | UNIQUE | UNIQUE (buyer_id) |  | NO ACTION |
| buyer_stats | buyer_stats_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_support_messages | [long value redacted] | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_support_messages | buyer_support_messages_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_support_messages | [long value redacted] | CHECK | CHECK (sender_role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_tier_history | [long value redacted] | FOREIGN KEY | FOREIGN KEY (buyer_user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_tier_history | buyer_tier_history_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_wallet_transactions | [long value redacted] | CHECK | CHECK (amount > 0::numeric) |  | NO ACTION |
| buyer_wallet_transactions | [long value redacted] | UNIQUE | UNIQUE (idempotency_key) |  | NO ACTION |
| buyer_wallet_transactions | buyer_wallet_transactions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_wallet_transactions | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_wallet_transactions | [long value redacted] | CHECK | CHECK (type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyer_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (wallet_id) REFERENCES buyer_wallets(id) ON DELETE CASCADE | public.buyer_wallets | CASCADE |
| buyer_wallets | buyer_wallets_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_wallets | buyer_wallets_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_wallets | buyer_wallets_user_id_key | UNIQUE | UNIQUE (user_id) |  | NO ACTION |
| buyer_wishlist_items | buyer_wishlist_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyer_wishlist_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| buyer_wishlist_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyer_wishlist_items | [long value redacted] | UNIQUE | UNIQUE (user_id, product_id, variant_key) |  | NO ACTION |
| buyers | buyers_membership_tier_check | CHECK | CHECK (membership_tier = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| buyers | buyers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| buyers | buyers_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| buyers | buyers_user_id_key | UNIQUE | UNIQUE (user_id) |  | NO ACTION |
| cancellation_messages | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| cancellation_messages | cancellation_messages_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| cancellation_messages | [long value redacted] | FOREIGN KEY | FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| cancellation_messages | [long value redacted] | CHECK | CHECK (sender_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| chat_messages | [long value redacted] | CHECK | CHECK (attachment_type IS NULL OR (attachment_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| chat_messages | chat_messages_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| chat_messages | chat_messages_room_id_fkey | FOREIGN KEY | FOREIGN KEY (room_id) REFERENCES chat_room(id) ON DELETE CASCADE | public.chat_room | CASCADE |
| chat_messages | chat_messages_sender_id_fkey | FOREIGN KEY | FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| chat_messages | chat_messages_sender_type_check | CHECK | CHECK (sender_type IS NULL OR (sender_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| chat_room | chat_room_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| chat_room | chat_room_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| chat_room | chat_room_seller_buyer_unique | UNIQUE | UNIQUE (seller_id, buyer_id) |  | NO ACTION |
| chat_room | chat_room_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| commission_settings | [long value redacted] | CHECK | CHECK (buyer_buffer_percentage >= 0::numeric AND buyer_buffer_percentage <= 100::numeric) |  | NO ACTION |
| commission_settings | commission_settings_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| commission_settings | [long value redacted] | CHECK | CHECK (seller_commission_percentage >= 0::numeric AND seller_commission_percentage <= 100::numeric) |  | NO ACTION |
| commission_settings | [long value redacted] | CHECK | CHECK (seller_gateway_fee_percentage >= 0::numeric AND seller_gateway_fee_percentage <= 100::numeric) |  | NO ACTION |
| commission_settings | commission_settings_singleton | CHECK | CHECK (id = 1) |  | NO ACTION |
| complaint_admin_replies | [long value redacted] | FOREIGN KEY | FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE | public.complaints | CASCADE |
| complaint_admin_replies | complaint_admin_replies_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| complaints | [long value redacted] | CHECK | CHECK (complainant_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| complaints | complaints_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| complaints | complaints_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| countries | countries_code_key | UNIQUE | UNIQUE (code) |  | NO ACTION |
| countries | countries_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| country_tax_ledger | country_tax_ledger_pkey | PRIMARY KEY | PRIMARY KEY (ledger_key) |  | NO ACTION |
| country_tax_ledger | [long value redacted] | CHECK | CHECK (total_tax_collected >= 0::numeric) |  | NO ACTION |
| currency_rates | currency_rates_country_code_key | UNIQUE | UNIQUE (country_code) |  | NO ACTION |
| currency_rates | [long value redacted] | CHECK | CHECK (exchange_rate > 0::numeric) |  | NO ACTION |
| currency_rates | currency_rates_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_items | deal_items_deal_id_fkey | FOREIGN KEY | FOREIGN KEY (deal_id) REFERENCES buyer_deal_requests(id) ON DELETE CASCADE | public.buyer_deal_requests | CASCADE |
| deal_items | deal_items_offer_id_fkey | FOREIGN KEY | FOREIGN KEY (offer_id) REFERENCES deal_offers(id) ON DELETE SET NULL | public.deal_offers | SET NULL |
| deal_items | deal_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_items | deal_items_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| deal_items | deal_items_product_required | CHECK | CHECK (product_id IS NOT NULL) |  | NO ACTION |
| deal_items | deal_items_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| deal_offers | deal_offers_deal_id_fkey | FOREIGN KEY | FOREIGN KEY (deal_id) REFERENCES buyer_deal_requests(id) ON DELETE CASCADE | public.buyer_deal_requests | CASCADE |
| deal_offers | [long value redacted] | UNIQUE | UNIQUE (deal_id, seller_id) |  | NO ACTION |
| deal_offers | deal_offers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_offers | deal_offers_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| deal_offers | deal_offers_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| deal_share_items | deal_share_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_share_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| deal_share_items | deal_share_items_profit_nonneg | CHECK | CHECK (profit_per_unit_gbp >= 0::numeric) |  | NO ACTION |
| deal_share_items | [long value redacted] | CHECK | CHECK (resell_price_gbp >= seller_price_snapshot_gbp) |  | NO ACTION |
| deal_share_items | [long value redacted] | CHECK | CHECK (resell_price_gbp >= 0::numeric) |  | NO ACTION |
| deal_share_items | deal_share_items_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| deal_share_items | [long value redacted] | CHECK | CHECK (seller_price_snapshot_gbp >= 0::numeric) |  | NO ACTION |
| deal_share_items | deal_share_items_share_id_fkey | FOREIGN KEY | FOREIGN KEY (share_id) REFERENCES deal_shares(id) ON DELETE CASCADE | public.deal_shares | CASCADE |
| deal_share_wallet_transactions | [long value redacted] | CHECK | CHECK (amount_gbp >= 0::numeric) |  | NO ACTION |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE CASCADE | public.order_items | CASCADE |
| deal_share_wallet_transactions | [long value redacted] | UNIQUE | UNIQUE (order_item_id) |  | NO ACTION |
| deal_share_wallet_transactions | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL | public.products | SET NULL |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (rejected_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (reseller_buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| deal_share_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (share_id) REFERENCES deal_shares(id) ON DELETE CASCADE | public.deal_shares | CASCADE |
| deal_share_wallet_transactions | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| deal_shares | deal_shares_deal_id_fkey | FOREIGN KEY | FOREIGN KEY (deal_id) REFERENCES buyer_deal_requests(id) ON DELETE CASCADE | public.buyer_deal_requests | CASCADE |
| deal_shares | deal_shares_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| deal_shares | deal_shares_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL | public.products | SET NULL |
| deal_shares | [long value redacted] | FOREIGN KEY | FOREIGN KEY (reseller_buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| deal_shares | deal_shares_scope_check | CHECK | CHECK (scope = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| deal_shares | deal_shares_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| dispute_activity_log | [long value redacted] | CHECK | CHECK (actor_type IS NULL OR (actor_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| dispute_activity_log | [long value redacted] | FOREIGN KEY | FOREIGN KEY (dispute_id) REFERENCES disputes(id) ON DELETE CASCADE | public.disputes | CASCADE |
| dispute_activity_log | dispute_activity_log_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| dispute_messages | [long value redacted] | FOREIGN KEY | FOREIGN KEY (dispute_id) REFERENCES disputes(id) ON DELETE CASCADE | public.disputes | CASCADE |
| dispute_messages | dispute_messages_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| dispute_messages | [long value redacted] | CHECK | CHECK (sender_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| disputes | disputes_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| disputes | disputes_dispute_code_key | UNIQUE | UNIQUE (dispute_code) |  | NO ACTION |
| disputes | disputes_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| disputes | disputes_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| disputes | disputes_priority_check | CHECK | CHECK (priority = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| disputes | disputes_refund_method_check | CHECK | CHECK (refund_method IS NULL OR (refund_method = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| disputes | [long value redacted] | CHECK | CHECK (resolution_status IS NULL OR (resolution_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| disputes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (resolution_submitted_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| disputes | disputes_resolution_type_check | CHECK | CHECK (resolution_type IS NULL OR (resolution_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| disputes | disputes_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| disputes | disputes_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| email_logs | email_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| email_templates | email_templates_audience_check | CHECK | CHECK (audience = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| email_templates | email_templates_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| email_templates | email_templates_type_key | UNIQUE | UNIQUE (type) |  | NO ACTION |
| home_hero_banners | home_hero_banners_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| mcp_oauth_auth_codes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (client_id) REFERENCES mcp_oauth_clients(client_id) ON DELETE CASCADE | public.mcp_oauth_clients | CASCADE |
| mcp_oauth_auth_codes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (connection_id) REFERENCES seller_mcp_connections(id) ON DELETE CASCADE | public.seller_mcp_connections | CASCADE |
| mcp_oauth_auth_codes | mcp_oauth_auth_codes_pkey | PRIMARY KEY | PRIMARY KEY (code_hash) |  | NO ACTION |
| mcp_oauth_auth_codes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| mcp_oauth_clients | mcp_oauth_clients_pkey | PRIMARY KEY | PRIMARY KEY (client_id) |  | NO ACTION |
| mcp_oauth_tokens | [long value redacted] | FOREIGN KEY | FOREIGN KEY (connection_id) REFERENCES seller_mcp_connections(id) ON DELETE CASCADE | public.seller_mcp_connections | CASCADE |
| mcp_oauth_tokens | mcp_oauth_tokens_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| mcp_oauth_tokens | mcp_oauth_tokens_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| mcp_oauth_tokens | mcp_oauth_tokens_token_hash_key | UNIQUE | UNIQUE (token_hash) |  | NO ACTION |
| mcp_oauth_tokens | [long value redacted] | CHECK | CHECK (token_kind = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| notifications | notifications_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) | public.orders | NO ACTION |
| notifications | notifications_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| notifications | notifications_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) | public.users | NO ACTION |
| offer_history | offer_history_actor_check | CHECK | CHECK (actor = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| offer_history | offer_history_offer_id_fkey | FOREIGN KEY | FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE | public.offers | CASCADE |
| offer_history | offer_history_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| offers | offers_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| offers | offers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| offers | offers_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE | public.products | CASCADE |
| offers | offers_quantity_check | CHECK | CHECK (quantity >= 1) |  | NO ACTION |
| offers | offers_round_number_check | CHECK | CHECK (round_number >= 1) |  | NO ACTION |
| offers | offers_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| offers | offers_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| order_email_log | order_email_log_event_check | CHECK | CHECK (event = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| order_email_log | order_email_log_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| order_email_log | order_email_log_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| order_email_log | order_email_log_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| order_items | order_items_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| order_items | order_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| order_items | order_items_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL | public.products | SET NULL |
| order_items | order_items_quantity_check | CHECK | CHECK (quantity >= 1) |  | NO ACTION |
| order_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (reseller_buyer_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| order_items | order_items_share_id_fkey | FOREIGN KEY | FOREIGN KEY (share_id) REFERENCES deal_shares(id) ON DELETE SET NULL | public.deal_shares | SET NULL |
| order_status_history | [long value redacted] | CHECK | CHECK (actor_type IS NULL OR (actor_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| order_status_history | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| order_status_history | order_status_history_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| orders | orders_accepted_offer_id_fkey | FOREIGN KEY | FOREIGN KEY (accepted_offer_id) REFERENCES accepted_offers(id) ON DELETE SET NULL | public.accepted_offers | SET NULL |
| orders | orders_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) | public.users | NO ACTION |
| orders | [long value redacted] | CHECK | CHECK (cancellation_status IS NULL OR (cancellation_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| orders | orders_dispute_status_check | CHECK | CHECK (dispute_status::text = ANY (ARRAY['[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text])) |  | NO ACTION |
| orders | orders_escrow_status_check | CHECK | CHECK (escrow_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| orders | orders_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| orders | orders_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL | public.products | SET NULL |
| orders | orders_promotion_id_fkey | FOREIGN KEY | FOREIGN KEY (promotion_id) REFERENCES paid_promotions(id) ON DELETE SET NULL | public.paid_promotions | SET NULL |
| orders | orders_reseller_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (reseller_buyer_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| orders | orders_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) | public.users | NO ACTION |
| orders | orders_share_id_fkey | FOREIGN KEY | FOREIGN KEY (share_id) REFERENCES deal_shares(id) ON DELETE SET NULL | public.deal_shares | SET NULL |
| orders | orders_status_check | CHECK | CHECK (status::text = ANY (ARRAY['[literal redacted]'::character varying, '[literal redacted]'::character varying, '[literal redacted]'::character varying, '[literal redacted]'::character varying, '[literal redacted]'::character varying, '[literal redacted]'::character varying, '[literal redacted]': |  | NO ACTION |
| otp_codes | otp_codes_email_key | UNIQUE | UNIQUE (email) |  | NO ACTION |
| otp_codes | otp_codes_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| paid_promotions | paid_promotions_bid_type_check | CHECK | CHECK (bid_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| paid_promotions | paid_promotions_bid_value_check | CHECK | CHECK (bid_value > 0::numeric) |  | NO ACTION |
| paid_promotions | paid_promotions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| paid_promotions | [long value redacted] | CHECK | CHECK (promotion_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| paid_promotions | paid_promotions_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| paid_promotions | paid_promotions_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| payout_order_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| payout_order_items | [long value redacted] | FOREIGN KEY | FOREIGN KEY (payout_id) REFERENCES seller_payouts(id) ON DELETE CASCADE | public.seller_payouts | CASCADE |
| payout_order_items | [long value redacted] | UNIQUE | UNIQUE (payout_id, order_id) |  | NO ACTION |
| payout_order_items | payout_order_items_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| payout_schedule_settings | [long value redacted] | CHECK | CHECK (id = 1) |  | NO ACTION |
| payout_schedule_settings | payout_schedule_settings_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| platform_settings | [long value redacted] | CHECK | CHECK (international_buffer_percentage >= 0::numeric AND international_buffer_percentage <= 100::numeric) |  | NO ACTION |
| platform_settings | platform_settings_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| platform_settings | platform_settings_singleton | CHECK | CHECK (id = 1) |  | NO ACTION |
| platform_settings | [long value redacted] | CHECK | CHECK (stripe_fixed_fee_amount >= 0::numeric) |  | NO ACTION |
| platform_settings | [long value redacted] | CHECK | CHECK (stripe_percentage_fee >= 0::numeric AND stripe_percentage_fee <= 100::numeric) |  | NO ACTION |
| products | products_approval_status_check | CHECK | CHECK (approval_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| products | [long value redacted] | CHECK | CHECK (handling_time_days IS NULL OR handling_time_days >= 1 AND handling_time_days <= 5) |  | NO ACTION |
| products | products_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| products | products_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) | public.users | NO ACTION |
| products | products_tags_source_check | CHECK | CHECK (tags_source = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| profiles | profiles_id_fkey | FOREIGN KEY | FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| profiles | profiles_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| profiles | profiles_role_check | CHECK | CHECK (role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| return_requests | return_requests_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| return_requests | return_requests_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| return_requests | return_requests_order_id_key | UNIQUE | UNIQUE (order_id) |  | NO ACTION |
| return_requests | return_requests_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| return_requests | [long value redacted] | CHECK | CHECK (refund_decision IS NULL OR (refund_decision = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| return_requests | [long value redacted] | CHECK | CHECK (refund_method IS NULL OR (refund_method = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| return_requests | [long value redacted] | CHECK | CHECK (refund_status IS NULL OR (refund_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| return_requests | [long value redacted] | CHECK | CHECK (return_method IS NULL OR (return_method = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| return_requests | return_requests_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| return_requests | return_requests_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| reviews | reviews_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) | public.users | NO ACTION |
| reviews | [long value redacted] | CHECK | CHECK (communication_rating IS NULL OR communication_rating >= 1 AND communication_rating <= 5) |  | NO ACTION |
| reviews | [long value redacted] | CHECK | CHECK (customer_service_rating IS NULL OR customer_service_rating >= 1 AND customer_service_rating <= 5) |  | NO ACTION |
| reviews | [long value redacted] | CHECK | CHECK (item_as_described_rating IS NULL OR item_as_described_rating >= 1 AND item_as_described_rating <= 5) |  | NO ACTION |
| reviews | reviews_moderated_by_fkey | FOREIGN KEY | FOREIGN KEY (moderated_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| reviews | reviews_moderation_status_check | CHECK | CHECK (moderation_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| reviews | reviews_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) | public.orders | NO ACTION |
| reviews | reviews_order_id_key | UNIQUE | UNIQUE (order_id) |  | NO ACTION |
| reviews | reviews_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| reviews | reviews_product_id_fkey | FOREIGN KEY | FOREIGN KEY (product_id) REFERENCES products(id) | public.products | NO ACTION |
| reviews | reviews_rating_check | CHECK | CHECK (rating >= 1 AND rating <= 5) |  | NO ACTION |
| reviews | reviews_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) | public.users | NO ACTION |
| reviews | [long value redacted] | CHECK | CHECK (shipping_charges_rating IS NULL OR shipping_charges_rating >= 1 AND shipping_charges_rating <= 5) |  | NO ACTION |
| reviews | [long value redacted] | CHECK | CHECK (shipping_speed_rating IS NULL OR shipping_speed_rating >= 1 AND shipping_speed_rating <= 5) |  | NO ACTION |
| search_logs | [long value redacted] | CHECK | CHECK (clicked_position IS NULL OR clicked_position >= 1) |  | NO ACTION |
| search_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (clicked_product_id) REFERENCES products(id) ON DELETE SET NULL | public.products | SET NULL |
| search_logs | search_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| search_logs | search_logs_result_count_check | CHECK | CHECK (result_count >= 0) |  | NO ACTION |
| search_logs | search_logs_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| search_suggestion_blocklist | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| search_suggestion_blocklist | [long value redacted] | CHECK | CHECK (term = lower(term)) |  | NO ACTION |
| search_synonym_groups | search_synonym_groups_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| search_synonym_groups | search_synonym_groups_terms_min | CHECK | CHECK (cardinality(terms) >= 2) |  | NO ACTION |
| seller_api_keys | seller_api_keys_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_api_keys | seller_api_keys_purpose_check | CHECK | CHECK (purpose = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_api_keys | seller_api_keys_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_api_keys | [long value redacted] | UNIQUE | UNIQUE (seller_id, key_prefix) |  | NO ACTION |
| seller_api_keys | seller_api_keys_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_api_message_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (api_key_id) REFERENCES seller_api_keys(id) ON DELETE SET NULL | public.seller_api_keys | SET NULL |
| seller_api_message_logs | seller_api_message_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_api_message_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_api_message_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (template_id) REFERENCES seller_message_templates(id) ON DELETE SET NULL | public.seller_message_templates | SET NULL |
| seller_api_request_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (api_key_id) REFERENCES seller_api_keys(id) ON DELETE CASCADE | public.seller_api_keys | CASCADE |
| seller_api_request_logs | seller_api_request_logs_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_api_request_logs | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_coupon_redemptions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_coupon_redemptions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (coupon_id) REFERENCES seller_coupons(id) ON DELETE CASCADE | public.seller_coupons | CASCADE |
| seller_coupon_redemptions | seller_coupon_redemptions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_coupons | [long value redacted] | CHECK | CHECK (applicable_to = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_coupons | [long value redacted] | CHECK | CHECK (discount_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_coupons | seller_coupons_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_coupons | seller_coupons_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_coupons | seller_coupons_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_customers | seller_customers_buyer_id_fkey | FOREIGN KEY | FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| seller_customers | seller_customers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_customers | seller_customers_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_customers | seller_customers_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_health_snapshots | seller_health_snapshots_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_health_snapshots | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_health_snapshots | [long value redacted] | UNIQUE | UNIQUE (seller_id, snapshot_date) |  | NO ACTION |
| seller_mcp_connections | [long value redacted] | FOREIGN KEY | FOREIGN KEY (api_key_id) REFERENCES seller_api_keys(id) ON DELETE CASCADE | public.seller_api_keys | CASCADE |
| seller_mcp_connections | seller_mcp_connections_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_mcp_connections | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_mcp_connections | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_message_templates | seller_message_templates_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_message_templates | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_password_change_requests | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_password_change_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (session_id) REFERENCES user_sessions(id) ON DELETE CASCADE | public.user_sessions | CASCADE |
| seller_password_change_requests | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_payouts | [long value redacted] | CHECK | CHECK (destination_method IS NULL OR (destination_method = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |  | NO ACTION |
| seller_payouts | seller_payouts_payout_code_key | UNIQUE | UNIQUE (payout_code) |  | NO ACTION |
| seller_payouts | seller_payouts_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_payouts | seller_payouts_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE | public.sellers | CASCADE |
| seller_payouts | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| seller_payouts | seller_payouts_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_penalties | seller_penalties_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) | public.orders | NO ACTION |
| seller_penalties | seller_penalties_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_penalties | [long value redacted] | FOREIGN KEY | FOREIGN KEY (resolved_by) REFERENCES users(id) | public.users | NO ACTION |
| seller_penalties | seller_penalties_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) | public.users | NO ACTION |
| seller_product_request_quotes | [long value redacted] | CHECK | CHECK (lead_time_days IS NULL OR lead_time_days >= 0) |  | NO ACTION |
| seller_product_request_quotes | [long value redacted] | CHECK | CHECK (moq IS NULL OR moq > 0) |  | NO ACTION |
| seller_product_request_quotes | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_product_request_quotes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (request_id) REFERENCES buyer_product_requests(id) ON DELETE CASCADE | public.buyer_product_requests | CASCADE |
| seller_product_request_quotes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_product_request_quotes | [long value redacted] | CHECK | CHECK (unit_price_gbp >= 0::numeric) |  | NO ACTION |
| seller_product_request_settings | [long value redacted] | PRIMARY KEY | PRIMARY KEY (seller_id) |  | NO ACTION |
| seller_product_request_settings | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_store_settings_edits | [long value redacted] | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_store_settings_edits | [long value redacted] | CHECK | CHECK (purpose = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_store_settings_edits | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE | public.sellers | CASCADE |
| seller_store_settings_edits | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_support_messages | seller_support_messages_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_support_messages | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| seller_support_messages | [long value redacted] | CHECK | CHECK (sender_role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| [long value redacted] | [long value redacted] | CHECK | CHECK (frequency = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| [long value redacted] | [long value redacted] | PRIMARY KEY | PRIMARY KEY (seller_id) |  | NO ACTION |
| [long value redacted] | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE | public.sellers | CASCADE |
| seller_wallet_transactions | [long value redacted] | CHECK | CHECK (amount > 0::numeric) |  | NO ACTION |
| seller_wallet_transactions | [long value redacted] | UNIQUE | UNIQUE (idempotency_key) |  | NO ACTION |
| seller_wallet_transactions | seller_wallet_transactions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| seller_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (related_order_id) REFERENCES orders(id) ON DELETE SET NULL | public.orders | SET NULL |
| seller_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (related_payout_id) REFERENCES seller_payouts(id) ON DELETE SET NULL | public.seller_payouts | SET NULL |
| seller_wallet_transactions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE | public.sellers | CASCADE |
| seller_wallet_transactions | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| seller_wallet_transactions | [long value redacted] | CHECK | CHECK (type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::t |  | NO ACTION |
| seller_wallets | seller_wallets_pkey | PRIMARY KEY | PRIMARY KEY (seller_id) |  | NO ACTION |
| seller_wallets | seller_wallets_seller_id_fkey | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE | public.sellers | CASCADE |
| seller_wallets | [long value redacted] | CHECK | CHECK (wallet_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| sellers | [long value redacted] | CHECK | CHECK (admin_approval_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| sellers | sellers_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| sellers | sellers_seller_tier_check | CHECK | CHECK (seller_tier = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| sellers | [long value redacted] | CHECK | CHECK (sla_shipping_hours >= 1 AND sla_shipping_hours <= 720) |  | NO ACTION |
| sellers | [long value redacted] | CHECK | CHECK (stripe_verification_status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| sellers | sellers_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| sellers | sellers_user_id_key | UNIQUE | UNIQUE (user_id) |  | NO ACTION |
| shipment_trackings | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL | public.orders | SET NULL |
| shipment_trackings | shipment_trackings_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| shipment_trackings | shipment_trackings_status_check | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| shipment_trackings | [long value redacted] | UNIQUE | UNIQUE (tracking_number) |  | NO ACTION |
| site_visitor_sessions | site_visitor_sessions_pkey | PRIMARY KEY | PRIMARY KEY (visitor_key, session_date) |  | NO ACTION |
| site_visitor_sessions | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| stripe_webhook_events | stripe_webhook_events_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| stripe_webhook_events | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| stripe_webhook_events | [long value redacted] | UNIQUE | UNIQUE (stripe_event_id) |  | NO ACTION |
| tax_rates | tax_rates_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| tax_rates | tax_rates_tax_rate_non_negative | CHECK | CHECK (tax_rate >= 0::numeric) |  | NO ACTION |
| tracking_events | tracking_events_order_id_fkey | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) | public.orders | NO ACTION |
| tracking_events | tracking_events_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| tracking_verifications | [long value redacted] | FOREIGN KEY | FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE | public.orders | CASCADE |
| tracking_verifications | [long value redacted] | UNIQUE | UNIQUE (order_id) |  | NO ACTION |
| tracking_verifications | tracking_verifications_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| tracking_verifications | [long value redacted] | FOREIGN KEY | FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| tracking_verifications | [long value redacted] | CHECK | CHECK (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| tracking_verifications | [long value redacted] | FOREIGN KEY | FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL | public.users | SET NULL |
| us_states | us_states_pkey | PRIMARY KEY | PRIMARY KEY (code) |  | NO ACTION |
| user_oauth_connections | user_oauth_connections_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| user_oauth_connections | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| user_oauth_connections | [long value redacted] | UNIQUE | UNIQUE (user_id, provider) |  | NO ACTION |
| user_security_activity | [long value redacted] | CHECK | CHECK (event_type = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |  | NO ACTION |
| user_security_activity | user_security_activity_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| user_security_activity | [long value redacted] | FOREIGN KEY | FOREIGN KEY (session_id) REFERENCES user_sessions(id) ON DELETE SET NULL | public.user_sessions | SET NULL |
| user_security_activity | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| user_security_codes | user_security_codes_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| user_security_codes | [long value redacted] | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| user_sessions | user_sessions_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| user_sessions | user_sessions_user_id_fkey | FOREIGN KEY | FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE | public.users | CASCADE |
| users | users_approved_by_fkey | FOREIGN KEY | FOREIGN KEY (approved_by) REFERENCES users(id) | public.users | NO ACTION |
| users | users_email_key | UNIQUE | UNIQUE (email) |  | NO ACTION |
| users | users_pkey | PRIMARY KEY | PRIMARY KEY (id) |  | NO ACTION |
| users | users_role_check | CHECK | CHECK (role::text = ANY (ARRAY['[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text])) |  | NO ACTION |
| users | users_seller_status_check | CHECK | CHECK (seller_status::text = ANY (ARRAY['[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::character varying::text, '[literal redacted]'::cha |  | NO ACTION |

## Public indexes

| Table | Index | Definition |
| --- | --- | --- |
| accepted_offers | [long value redacted] | CREATE INDEX [long value redacted] ON public.accepted_offers USING btree (lower(guest_email)) WHERE ((guest_email IS NOT NULL) AND (buyer_id IS NULL)) |
| accepted_offers | accepted_offers_offer_id_key | CREATE UNIQUE INDEX accepted_offers_offer_id_key ON public.accepted_offers USING btree (offer_id) |
| accepted_offers | accepted_offers_pkey | CREATE UNIQUE INDEX accepted_offers_pkey ON public.accepted_offers USING btree (id) |
| accepted_offers | idx_accepted_offers_buyer_id | CREATE INDEX idx_accepted_offers_buyer_id ON public.accepted_offers USING btree (buyer_id) |
| accepted_offers | idx_accepted_offers_product_id | CREATE INDEX idx_accepted_offers_product_id ON public.accepted_offers USING btree (product_id) |
| accepted_offers | [long value redacted] | CREATE INDEX [long value redacted] ON public.accepted_offers USING btree (purchase_deadline) |
| accepted_offers | idx_accepted_offers_seller_id | CREATE INDEX idx_accepted_offers_seller_id ON public.accepted_offers USING btree (seller_id) |
| admin_audit_logs | admin_audit_logs_pkey | CREATE UNIQUE INDEX admin_audit_logs_pkey ON public.admin_audit_logs USING btree (id) |
| admin_audit_logs | idx_admin_audit_logs_created | CREATE INDEX idx_admin_audit_logs_created ON public.admin_audit_logs USING btree (created_at DESC) |
| admins | admins_email_key | CREATE UNIQUE INDEX admins_email_key ON public.admins USING btree (email) |
| admins | admins_pkey | CREATE UNIQUE INDEX admins_pkey ON public.admins USING btree (id) |
| admins | admins_user_id_key | CREATE UNIQUE INDEX admins_user_id_key ON public.admins USING btree (user_id) |
| admins | idx_admins_email | CREATE INDEX idx_admins_email ON public.admins USING btree (lower(email)) |
| admins | idx_admins_invite_token | CREATE INDEX idx_admins_invite_token ON public.admins USING btree (invite_token) WHERE (invite_token IS NOT NULL) |
| admins | idx_admins_status | CREATE INDEX idx_admins_status ON public.admins USING btree (status, invite_status) |
| agreement_acceptances | agreement_acceptances_pkey | CREATE UNIQUE INDEX agreement_acceptances_pkey ON public.agreement_acceptances USING btree (id) |
| agreement_acceptances | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.agreement_acceptances USING btree (user_id, agreement_version_id) |
| agreement_acceptances | idx_agreement_acceptances_user | CREATE INDEX idx_agreement_acceptances_user ON public.agreement_acceptances USING btree (user_id, accepted_at DESC) |
| agreement_templates | agreement_templates_pkey | CREATE UNIQUE INDEX agreement_templates_pkey ON public.agreement_templates USING btree (id) |
| agreement_templates | agreement_templates_slug_key | CREATE UNIQUE INDEX agreement_templates_slug_key ON public.agreement_templates USING btree (slug) |
| agreement_versions | agreement_versions_pkey | CREATE UNIQUE INDEX agreement_versions_pkey ON public.agreement_versions USING btree (id) |
| agreement_versions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.agreement_versions USING btree (template_id, version_number) |
| agreement_versions | idx_agreement_versions_template | CREATE INDEX idx_agreement_versions_template ON public.agreement_versions USING btree (template_id, version_number DESC) |
| blog_posts | blog_posts_pkey | CREATE UNIQUE INDEX blog_posts_pkey ON public.blog_posts USING btree (id) |
| blog_posts | blog_posts_slug_key | CREATE UNIQUE INDEX blog_posts_slug_key ON public.blog_posts USING btree (slug) |
| blog_posts | idx_blog_posts_published | CREATE INDEX idx_blog_posts_published ON public.blog_posts USING btree (is_published, published_at DESC) |
| blog_posts | idx_blog_posts_slug | CREATE INDEX idx_blog_posts_slug ON public.blog_posts USING btree (slug) |
| brand_approval_requests | brand_approval_requests_pkey | CREATE UNIQUE INDEX brand_approval_requests_pkey ON public.brand_approval_requests USING btree (id) |
| brand_approval_requests | idx_brand_approval_seller | CREATE INDEX idx_brand_approval_seller ON public.brand_approval_requests USING btree (seller_id, created_at DESC) |
| buyer_addresses | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_addresses USING btree (user_id) WHERE (is_default = true) |
| buyer_addresses | buyer_addresses_pkey | CREATE UNIQUE INDEX buyer_addresses_pkey ON public.buyer_addresses USING btree (id) |
| buyer_addresses | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_addresses USING btree (user_id, is_default) |
| buyer_addresses | buyer_addresses_user_id_idx | CREATE INDEX buyer_addresses_user_id_idx ON public.buyer_addresses USING btree (user_id) |
| buyer_cart_items | buyer_cart_items_pkey | CREATE UNIQUE INDEX buyer_cart_items_pkey ON public.buyer_cart_items USING btree (id) |
| buyer_cart_items | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_cart_items USING btree (user_id, product_id, variant_key) |
| buyer_cart_items | buyer_cart_items_user_idx | CREATE INDEX buyer_cart_items_user_idx ON public.buyer_cart_items USING btree (user_id, updated_at DESC) |
| buyer_cart_items | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_cart_items USING btree (user_id, selected_for_checkout) |
| buyer_deal_requests | buyer_deal_requests_buyer_idx | CREATE INDEX buyer_deal_requests_buyer_idx ON public.buyer_deal_requests USING btree (buyer_user_id, created_at DESC) |
| buyer_deal_requests | buyer_deal_requests_created_idx | CREATE INDEX buyer_deal_requests_created_idx ON public.buyer_deal_requests USING btree (created_at DESC) |
| buyer_deal_requests | buyer_deal_requests_pkey | CREATE UNIQUE INDEX buyer_deal_requests_pkey ON public.buyer_deal_requests USING btree (id) |
| buyer_deal_requests | buyer_deal_requests_status_idx | CREATE INDEX buyer_deal_requests_status_idx ON public.buyer_deal_requests USING btree (status, created_at DESC) |
| buyer_engagement_items | buyer_engagement_items_pkey | CREATE UNIQUE INDEX buyer_engagement_items_pkey ON public.buyer_engagement_items USING btree (id) |
| buyer_engagement_items | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_engagement_items USING btree (product_id, kind) |
| buyer_engagement_items | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_engagement_items USING btree (user_id, product_id, kind, variant_key) |
| buyer_engagement_items | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_engagement_items USING btree (user_id, kind) |
| [long value redacted] | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.[long value redacted] USING btree (id) |
| [long value redacted] | [long value redacted] | CREATE INDEX [long value redacted] ON public.[long value redacted] USING btree (quote_id, created_at DESC) |
| [long value redacted] | [long value redacted] | CREATE INDEX [long value redacted] ON public.[long value redacted] USING btree (request_id, created_at DESC) |
| buyer_product_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_product_requests USING btree (lower(guest_email)) WHERE ((guest_email IS NOT NULL) AND (user_id IS NULL)) |
| buyer_product_requests | buyer_product_requests_pkey | CREATE UNIQUE INDEX buyer_product_requests_pkey ON public.buyer_product_requests USING btree (id) |
| buyer_product_requests | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_product_requests USING btree (request_code) |
| buyer_product_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_product_requests USING btree (status, created_at DESC) |
| buyer_product_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_product_requests USING btree (user_id, created_at DESC) |
| buyer_stats | buyer_stats_buyer_id_key | CREATE UNIQUE INDEX buyer_stats_buyer_id_key ON public.buyer_stats USING btree (buyer_id) |
| buyer_stats | buyer_stats_pkey | CREATE UNIQUE INDEX buyer_stats_pkey ON public.buyer_stats USING btree (id) |
| buyer_support_messages | buyer_support_messages_pkey | CREATE UNIQUE INDEX buyer_support_messages_pkey ON public.buyer_support_messages USING btree (id) |
| buyer_support_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_support_messages USING btree (buyer_id) |
| buyer_support_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_support_messages USING btree (buyer_id, created_at) |
| buyer_support_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_support_messages USING btree (buyer_id, created_at DESC) WHERE ((sender_role = '[literal redacted]'::text) AND (is_read = false)) |
| buyer_tier_history | buyer_tier_history_pkey | CREATE UNIQUE INDEX buyer_tier_history_pkey ON public.buyer_tier_history USING btree (id) |
| buyer_tier_history | idx_buyer_tier_history_user | CREATE INDEX idx_buyer_tier_history_user ON public.buyer_tier_history USING btree (buyer_user_id, created_at DESC) |
| buyer_wallet_transactions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_wallet_transactions USING btree (idempotency_key) |
| buyer_wallet_transactions | buyer_wallet_transactions_pkey | CREATE UNIQUE INDEX buyer_wallet_transactions_pkey ON public.buyer_wallet_transactions USING btree (id) |
| buyer_wallet_transactions | buyer_wallet_tx_pi_idx | CREATE INDEX buyer_wallet_tx_pi_idx ON public.buyer_wallet_transactions USING btree (stripe_payment_intent_id) WHERE (stripe_payment_intent_id IS NOT NULL) |
| buyer_wallet_transactions | buyer_wallet_tx_session_idx | CREATE INDEX buyer_wallet_tx_session_idx ON public.buyer_wallet_transactions USING btree (stripe_checkout_session_id) WHERE (stripe_checkout_session_id IS NOT NULL) |
| buyer_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_wallet_transactions USING btree (user_id, created_at DESC) |
| buyer_wallet_transactions | buyer_wallet_tx_wallet_idx | CREATE INDEX buyer_wallet_tx_wallet_idx ON public.buyer_wallet_transactions USING btree (wallet_id, created_at DESC) |
| buyer_wallets | buyer_wallets_pkey | CREATE UNIQUE INDEX buyer_wallets_pkey ON public.buyer_wallets USING btree (id) |
| buyer_wallets | buyer_wallets_user_id_idx | CREATE INDEX buyer_wallets_user_id_idx ON public.buyer_wallets USING btree (user_id) |
| buyer_wallets | buyer_wallets_user_id_key | CREATE UNIQUE INDEX buyer_wallets_user_id_key ON public.buyer_wallets USING btree (user_id) |
| buyer_wishlist_items | buyer_wishlist_items_pkey | CREATE UNIQUE INDEX buyer_wishlist_items_pkey ON public.buyer_wishlist_items USING btree (id) |
| buyer_wishlist_items | [long value redacted] | CREATE INDEX [long value redacted] ON public.buyer_wishlist_items USING btree (user_id, created_at DESC) |
| buyer_wishlist_items | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.buyer_wishlist_items USING btree (user_id, product_id, variant_key) |
| buyers | buyers_pkey | CREATE UNIQUE INDEX buyers_pkey ON public.buyers USING btree (id) |
| buyers | buyers_user_id_key | CREATE UNIQUE INDEX buyers_user_id_key ON public.buyers USING btree (user_id) |
| buyers | idx_buyers_email_unique | CREATE UNIQUE INDEX idx_buyers_email_unique ON public.buyers USING btree (lower(email)) WHERE (email IS NOT NULL) |
| buyers | idx_buyers_user_id | CREATE INDEX idx_buyers_user_id ON public.buyers USING btree (user_id) |
| cancellation_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.cancellation_messages USING btree (order_id, created_at) |
| cancellation_messages | cancellation_messages_pkey | CREATE UNIQUE INDEX cancellation_messages_pkey ON public.cancellation_messages USING btree (id) |
| chat_messages | chat_messages_pkey | CREATE UNIQUE INDEX chat_messages_pkey ON public.chat_messages USING btree (id) |
| chat_messages | idx_chat_messages_room_created | CREATE INDEX idx_chat_messages_room_created ON public.chat_messages USING btree (room_id, created_at) |
| chat_messages | idx_chat_messages_room_read | CREATE INDEX idx_chat_messages_room_read ON public.chat_messages USING btree (room_id, is_read, created_at DESC) |
| chat_messages | idx_chat_messages_room_unread | CREATE INDEX idx_chat_messages_room_unread ON public.chat_messages USING btree (room_id) WHERE (is_read = false) |
| chat_room | chat_room_pkey | CREATE UNIQUE INDEX chat_room_pkey ON public.chat_room USING btree (id) |
| chat_room | chat_room_seller_buyer_unique | CREATE UNIQUE INDEX chat_room_seller_buyer_unique ON public.chat_room USING btree (seller_id, buyer_id) |
| chat_room | idx_chat_room_buyer_id | CREATE INDEX idx_chat_room_buyer_id ON public.chat_room USING btree (buyer_id) |
| chat_room | idx_chat_room_seller_id | CREATE INDEX idx_chat_room_seller_id ON public.chat_room USING btree (seller_id) |
| chat_room | idx_chat_room_updated_at | CREATE INDEX idx_chat_room_updated_at ON public.chat_room USING btree (updated_at DESC) |
| commission_settings | commission_settings_pkey | CREATE UNIQUE INDEX commission_settings_pkey ON public.commission_settings USING btree (id) |
| complaint_admin_replies | [long value redacted] | CREATE INDEX [long value redacted] ON public.complaint_admin_replies USING btree (complaint_id, created_at) |
| complaint_admin_replies | complaint_admin_replies_pkey | CREATE UNIQUE INDEX complaint_admin_replies_pkey ON public.complaint_admin_replies USING btree (id) |
| complaints | complaints_pkey | CREATE UNIQUE INDEX complaints_pkey ON public.complaints USING btree (id) |
| complaints | complaints_type_created_at_idx | CREATE INDEX complaints_type_created_at_idx ON public.complaints USING btree (complainant_type, created_at DESC) |
| complaints | complaints_user_id_idx | CREATE INDEX complaints_user_id_idx ON public.complaints USING btree (user_id, created_at DESC) |
| countries | countries_code_key | CREATE UNIQUE INDEX countries_code_key ON public.countries USING btree (code) |
| countries | countries_pkey | CREATE UNIQUE INDEX countries_pkey ON public.countries USING btree (id) |
| country_tax_ledger | country_tax_ledger_pkey | CREATE UNIQUE INDEX country_tax_ledger_pkey ON public.country_tax_ledger USING btree (ledger_key) |
| country_tax_ledger | idx_country_tax_ledger_country | CREATE INDEX idx_country_tax_ledger_country ON public.country_tax_ledger USING btree (country_code) |
| country_tax_ledger | idx_country_tax_ledger_state | CREATE INDEX idx_country_tax_ledger_state ON public.country_tax_ledger USING btree (country_code, state_code) WHERE (state_code IS NOT NULL) |
| currency_rates | currency_rates_country_code_key | CREATE UNIQUE INDEX currency_rates_country_code_key ON public.currency_rates USING btree (country_code) |
| currency_rates | currency_rates_pkey | CREATE UNIQUE INDEX currency_rates_pkey ON public.currency_rates USING btree (id) |
| deal_items | deal_items_deal_seller_idx | CREATE INDEX deal_items_deal_seller_idx ON public.deal_items USING btree (deal_id, seller_id, created_at DESC) |
| deal_items | deal_items_offer_idx | CREATE INDEX deal_items_offer_idx ON public.deal_items USING btree (offer_id) WHERE (offer_id IS NOT NULL) |
| deal_items | deal_items_pkey | CREATE UNIQUE INDEX deal_items_pkey ON public.deal_items USING btree (id) |
| deal_items | deal_items_unique_product | CREATE UNIQUE INDEX deal_items_unique_product ON public.deal_items USING btree (deal_id, seller_id, product_id) WHERE (product_id IS NOT NULL) |
| deal_offers | deal_offers_buyer_unseen_idx | CREATE INDEX deal_offers_buyer_unseen_idx ON public.deal_offers USING btree (deal_id, seen_by_buyer) WHERE (seen_by_buyer = false) |
| deal_offers | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.deal_offers USING btree (deal_id, seller_id) |
| deal_offers | deal_offers_deal_idx | CREATE INDEX deal_offers_deal_idx ON public.deal_offers USING btree (deal_id, sent_at DESC) |
| deal_offers | deal_offers_pkey | CREATE UNIQUE INDEX deal_offers_pkey ON public.deal_offers USING btree (id) |
| deal_offers | deal_offers_seller_idx | CREATE INDEX deal_offers_seller_idx ON public.deal_offers USING btree (seller_id, sent_at DESC) |
| deal_share_items | deal_share_items_pkey | CREATE UNIQUE INDEX deal_share_items_pkey ON public.deal_share_items USING btree (id) |
| deal_share_items | deal_share_items_share_idx | CREATE INDEX deal_share_items_share_idx ON public.deal_share_items USING btree (share_id, sort_order) |
| deal_share_items | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.deal_share_items USING btree (share_id, product_id) |
| deal_share_wallet_transactions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.deal_share_wallet_transactions USING btree (order_item_id) |
| deal_share_wallet_transactions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.deal_share_wallet_transactions USING btree (id) |
| deal_share_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.deal_share_wallet_transactions USING btree (status, awaiting_approval_at DESC) WHERE (status = '[literal redacted]'::text) |
| deal_share_wallet_transactions | deal_share_wallet_tx_order_idx | CREATE INDEX deal_share_wallet_tx_order_idx ON public.deal_share_wallet_transactions USING btree (order_id) |
| deal_share_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.deal_share_wallet_transactions USING btree (status, delivered_at) WHERE (status = '[literal redacted]'::text) |
| deal_share_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.deal_share_wallet_transactions USING btree (reseller_buyer_id, created_at DESC) |
| deal_shares | deal_shares_deal_idx | CREATE INDEX deal_shares_deal_idx ON public.deal_shares USING btree (deal_id, created_at DESC) |
| deal_shares | deal_shares_pkey | CREATE UNIQUE INDEX deal_shares_pkey ON public.deal_shares USING btree (id) |
| deal_shares | deal_shares_reseller_idx | CREATE INDEX deal_shares_reseller_idx ON public.deal_shares USING btree (reseller_buyer_id, created_at DESC) |
| dispute_activity_log | [long value redacted] | CREATE INDEX [long value redacted] ON public.dispute_activity_log USING btree (dispute_id, created_at DESC) |
| dispute_activity_log | dispute_activity_log_pkey | CREATE UNIQUE INDEX dispute_activity_log_pkey ON public.dispute_activity_log USING btree (id) |
| dispute_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.dispute_messages USING btree (dispute_id, created_at) |
| dispute_messages | dispute_messages_pkey | CREATE UNIQUE INDEX dispute_messages_pkey ON public.dispute_messages USING btree (id) |
| disputes | disputes_buyer_idx | CREATE INDEX disputes_buyer_idx ON public.disputes USING btree (buyer_id, opened_at DESC) |
| disputes | disputes_dispute_code_key | CREATE UNIQUE INDEX disputes_dispute_code_key ON public.disputes USING btree (dispute_code) |
| disputes | disputes_order_idx | CREATE INDEX disputes_order_idx ON public.disputes USING btree (order_id) |
| disputes | disputes_pkey | CREATE UNIQUE INDEX disputes_pkey ON public.disputes USING btree (id) |
| disputes | disputes_seller_idx | CREATE INDEX disputes_seller_idx ON public.disputes USING btree (seller_id, opened_at DESC) |
| disputes | disputes_status_opened_idx | CREATE INDEX disputes_status_opened_idx ON public.disputes USING btree (status, opened_at DESC) |
| email_logs | email_logs_pkey | CREATE UNIQUE INDEX email_logs_pkey ON public.email_logs USING btree (id) |
| email_logs | [long value redacted] | CREATE INDEX [long value redacted] ON public.email_logs USING btree (sent_at DESC) WHERE (type = '[literal redacted]'::text) |
| email_logs | idx_email_logs_audience_sent_at | CREATE INDEX idx_email_logs_audience_sent_at ON public.email_logs USING btree (audience, sent_at DESC) WHERE (audience IS NOT NULL) |
| email_logs | idx_email_logs_recipient | CREATE INDEX idx_email_logs_recipient ON public.email_logs USING btree (recipient) |
| email_logs | idx_email_logs_type_sent_at | CREATE INDEX idx_email_logs_type_sent_at ON public.email_logs USING btree (type, sent_at DESC) |
| email_templates | email_templates_audience_idx | CREATE INDEX email_templates_audience_idx ON public.email_templates USING btree (audience) |
| email_templates | email_templates_pkey | CREATE UNIQUE INDEX email_templates_pkey ON public.email_templates USING btree (id) |
| email_templates | [long value redacted] | CREATE INDEX [long value redacted] ON public.email_templates USING btree (trigger_event, audience) WHERE (is_active = true) |
| email_templates | email_templates_type_key | CREATE UNIQUE INDEX email_templates_type_key ON public.email_templates USING btree (type) |
| home_hero_banners | home_hero_banners_pkey | CREATE UNIQUE INDEX home_hero_banners_pkey ON public.home_hero_banners USING btree (id) |
| home_hero_banners | [long value redacted] | CREATE INDEX [long value redacted] ON public.home_hero_banners USING btree (is_enabled, sort_order) |
| mcp_oauth_auth_codes | [long value redacted] | CREATE INDEX [long value redacted] ON public.mcp_oauth_auth_codes USING btree (expires_at) |
| mcp_oauth_auth_codes | mcp_oauth_auth_codes_pkey | CREATE UNIQUE INDEX mcp_oauth_auth_codes_pkey ON public.mcp_oauth_auth_codes USING btree (code_hash) |
| mcp_oauth_clients | mcp_oauth_clients_pkey | CREATE UNIQUE INDEX mcp_oauth_clients_pkey ON public.mcp_oauth_clients USING btree (client_id) |
| mcp_oauth_tokens | mcp_oauth_tokens_connection_idx | CREATE INDEX mcp_oauth_tokens_connection_idx ON public.mcp_oauth_tokens USING btree (connection_id, token_kind) |
| mcp_oauth_tokens | mcp_oauth_tokens_hash_idx | CREATE INDEX mcp_oauth_tokens_hash_idx ON public.mcp_oauth_tokens USING btree (token_hash) WHERE (revoked_at IS NULL) |
| mcp_oauth_tokens | mcp_oauth_tokens_pkey | CREATE UNIQUE INDEX mcp_oauth_tokens_pkey ON public.mcp_oauth_tokens USING btree (id) |
| mcp_oauth_tokens | mcp_oauth_tokens_token_hash_key | CREATE UNIQUE INDEX mcp_oauth_tokens_token_hash_key ON public.mcp_oauth_tokens USING btree (token_hash) |
| notifications | notifications_pkey | CREATE UNIQUE INDEX notifications_pkey ON public.notifications USING btree (id) |
| offer_history | idx_offer_history_offer_id | CREATE INDEX idx_offer_history_offer_id ON public.offer_history USING btree (offer_id, created_at) |
| offer_history | offer_history_pkey | CREATE UNIQUE INDEX offer_history_pkey ON public.offer_history USING btree (id) |
| offers | idx_offers_buyer_id | CREATE INDEX idx_offers_buyer_id ON public.offers USING btree (buyer_id) |
| offers | [long value redacted] | CREATE INDEX [long value redacted] ON public.offers USING btree (buyer_id, product_id, variant_key, created_at DESC) WHERE (status = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text, '[literal redacted]'::text])) |
| offers | idx_offers_expires_at | CREATE INDEX idx_offers_expires_at ON public.offers USING btree (expires_at) |
| offers | idx_offers_product_id | CREATE INDEX idx_offers_product_id ON public.offers USING btree (product_id) |
| offers | idx_offers_seller_id | CREATE INDEX idx_offers_seller_id ON public.offers USING btree (seller_id) |
| offers | idx_offers_status | CREATE INDEX idx_offers_status ON public.offers USING btree (status) |
| offers | offers_guest_email_lower_idx | CREATE INDEX offers_guest_email_lower_idx ON public.offers USING btree (lower(guest_email)) WHERE ((guest_email IS NOT NULL) AND (buyer_id IS NULL)) |
| offers | offers_pkey | CREATE UNIQUE INDEX offers_pkey ON public.offers USING btree (id) |
| order_email_log | [long value redacted] | CREATE INDEX [long value redacted] ON public.order_email_log USING btree (event, sent_at DESC) |
| order_email_log | order_email_log_order_id_idx | CREATE INDEX order_email_log_order_id_idx ON public.order_email_log USING btree (order_id) |
| order_email_log | order_email_log_pkey | CREATE UNIQUE INDEX order_email_log_pkey ON public.order_email_log USING btree (id) |
| order_email_log | order_email_log_unique_sent | CREATE UNIQUE INDEX order_email_log_unique_sent ON public.order_email_log USING btree (order_id, COALESCE(shipment_id, '[literal redacted]'::uuid), event) WHERE (status = '[literal redacted]'::text) |
| order_items | idx_order_items_order_id | CREATE INDEX idx_order_items_order_id ON public.order_items USING btree (order_id) |
| order_items | idx_order_items_product_id | CREATE INDEX idx_order_items_product_id ON public.order_items USING btree (product_id) |
| order_items | order_items_pkey | CREATE UNIQUE INDEX order_items_pkey ON public.order_items USING btree (id) |
| order_items | order_items_share_idx | CREATE INDEX order_items_share_idx ON public.order_items USING btree (share_id) WHERE (share_id IS NOT NULL) |
| order_status_history | [long value redacted] | CREATE INDEX [long value redacted] ON public.order_status_history USING btree (order_id, created_at) |
| order_status_history | order_status_history_pkey | CREATE UNIQUE INDEX order_status_history_pkey ON public.order_status_history USING btree (id) |
| orders | idx_orders_buyer_status_created | CREATE INDEX idx_orders_buyer_status_created ON public.orders USING btree (buyer_id, status, created_at DESC) |
| orders | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.orders USING btree (cancellation_id) WHERE (cancellation_id IS NOT NULL) |
| orders | [long value redacted] | CREATE INDEX [long value redacted] ON public.orders USING btree (cancellation_requested_at) WHERE (cancellation_requested_at IS NOT NULL) |
| orders | idx_orders_cancellation_status | CREATE INDEX idx_orders_cancellation_status ON public.orders USING btree (cancellation_status) WHERE (cancellation_status IS NOT NULL) |
| orders | idx_orders_escrow_release | CREATE INDEX idx_orders_escrow_release ON public.orders USING btree (escrow_status, escrow_release_at) WHERE (escrow_status = '[literal redacted]'::text) |
| orders | idx_orders_paid_at | CREATE INDEX idx_orders_paid_at ON public.orders USING btree (paid_at DESC NULLS LAST) WHERE (paid_at IS NOT NULL) |
| orders | idx_orders_pending_approval | CREATE INDEX idx_orders_pending_approval ON public.orders USING btree (status) WHERE ((status)::text = '[literal redacted]'::text) |
| orders | idx_orders_promotion_id | CREATE INDEX idx_orders_promotion_id ON public.orders USING btree (promotion_id) |
| orders | idx_orders_seller_created | CREATE INDEX idx_orders_seller_created ON public.orders USING btree (seller_id, created_at DESC) |
| orders | idx_orders_seller_status | CREATE INDEX idx_orders_seller_status ON public.orders USING btree (seller_id, status) |
| orders | idx_orders_stripe_session | CREATE INDEX idx_orders_stripe_session ON public.orders USING btree (stripe_checkout_session_id) |
| orders | idx_orders_tax_ledger_applied | CREATE INDEX idx_orders_tax_ledger_applied ON public.orders USING btree (tax_ledger_applied) WHERE (tax_ledger_applied = false) |
| orders | orders_buyer_address_id_idx | CREATE INDEX orders_buyer_address_id_idx ON public.orders USING btree (buyer_address_id) WHERE (buyer_address_id IS NOT NULL) |
| orders | orders_guest_email_lower_idx | CREATE INDEX orders_guest_email_lower_idx ON public.orders USING btree (lower(guest_email)) WHERE ((guest_email IS NOT NULL) AND (buyer_id IS NULL)) |
| orders | [long value redacted] | CREATE INDEX [long value redacted] ON public.orders USING btree (payment_approval_one_off) WHERE (payment_approval_one_off = true) |
| orders | orders_payout_frozen_at_idx | CREATE INDEX orders_payout_frozen_at_idx ON public.orders USING btree (payout_frozen_at) WHERE (payout_frozen_at IS NOT NULL) |
| orders | orders_pkey | CREATE UNIQUE INDEX orders_pkey ON public.orders USING btree (id) |
| otp_codes | idx_otp_codes_attempt_count | CREATE INDEX idx_otp_codes_attempt_count ON public.otp_codes USING btree (attempt_count) WHERE (attempt_count > 0) |
| otp_codes | idx_otp_codes_email | CREATE INDEX idx_otp_codes_email ON public.otp_codes USING btree (email) |
| otp_codes | idx_otp_codes_expires_at | CREATE INDEX idx_otp_codes_expires_at ON public.otp_codes USING btree (expires_at) |
| otp_codes | idx_otp_codes_purpose | CREATE INDEX idx_otp_codes_purpose ON public.otp_codes USING btree (purpose) |
| otp_codes | otp_codes_email_key | CREATE UNIQUE INDEX otp_codes_email_key ON public.otp_codes USING btree (email) |
| otp_codes | otp_codes_pkey | CREATE UNIQUE INDEX otp_codes_pkey ON public.otp_codes USING btree (id) |
| paid_promotions | idx_paid_promotions_seller | CREATE INDEX idx_paid_promotions_seller ON public.paid_promotions USING btree (seller_id) |
| paid_promotions | [long value redacted] | CREATE INDEX [long value redacted] ON public.paid_promotions USING btree (promotion_type, status, bid_value DESC) |
| paid_promotions | paid_promotions_pkey | CREATE UNIQUE INDEX paid_promotions_pkey ON public.paid_promotions USING btree (id) |
| payout_order_items | payout_order_items_order_idx | CREATE INDEX payout_order_items_order_idx ON public.payout_order_items USING btree (order_id) |
| payout_order_items | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.payout_order_items USING btree (payout_id, order_id) |
| payout_order_items | payout_order_items_payout_idx | CREATE INDEX payout_order_items_payout_idx ON public.payout_order_items USING btree (payout_id) |
| payout_order_items | payout_order_items_pkey | CREATE UNIQUE INDEX payout_order_items_pkey ON public.payout_order_items USING btree (id) |
| payout_schedule_settings | payout_schedule_settings_pkey | CREATE UNIQUE INDEX payout_schedule_settings_pkey ON public.payout_schedule_settings USING btree (id) |
| platform_settings | platform_settings_pkey | CREATE UNIQUE INDEX platform_settings_pkey ON public.platform_settings USING btree (id) |
| product_search_vocab | idx_product_search_vocab_trgm | CREATE INDEX idx_product_search_vocab_trgm ON public.product_search_vocab USING gin (word gin_trgm_ops) |
| product_search_vocab | idx_product_search_vocab_word | CREATE UNIQUE INDEX idx_product_search_vocab_word ON public.product_search_vocab USING btree (word) |
| products | idx_products_approval_status | CREATE INDEX idx_products_approval_status ON public.products USING btree (approval_status) |
| products | [long value redacted] | CREATE INDEX [long value redacted] ON public.products USING btree (id) WHERE ((is_active = true) AND (approval_status = '[literal redacted]'::text) AND ((is_removed = false) OR (is_removed IS NULL)) AND (inventory > 0)) |
| products | idx_products_catalog_list | CREATE INDEX idx_products_catalog_list ON public.products USING btree (seller_ranking_score DESC, created_at DESC) WHERE ((approval_status = '[literal redacted]'::text) AND (is_active = true) AND (is_removed = false)) |
| products | idx_products_category | CREATE INDEX idx_products_category ON public.products USING btree (category) WHERE ((approval_status = '[literal redacted]'::text) AND (is_active = true) AND (is_removed = false)) |
| products | idx_products_category_trgm | CREATE INDEX idx_products_category_trgm ON public.products USING gin (category gin_trgm_ops) |
| products | idx_products_click_count | CREATE INDEX idx_products_click_count ON public.products USING btree (click_count DESC) |
| products | idx_products_description_trgm | CREATE INDEX idx_products_description_trgm ON public.products USING gin (description gin_trgm_ops) |
| products | idx_products_flash_deal_active | CREATE INDEX idx_products_flash_deal_active ON public.products USING btree (is_flash_deal, seller_ranking_score DESC, created_at DESC) WHERE ((is_flash_deal = true) AND (is_active = true) AND (is_removed = false)) |
| products | idx_products_pending_approval | CREATE INDEX idx_products_pending_approval ON public.products USING btree (approval_status, created_at DESC) WHERE (approval_status = '[literal redacted]'::text) |
| products | idx_products_search_tsv_gin | CREATE INDEX idx_products_search_tsv_gin ON public.products USING gin (search_tsv) |
| products | idx_products_seller_list | CREATE INDEX idx_products_seller_list ON public.products USING btree (seller_id, created_at DESC) WHERE (is_removed = false) |
| products | idx_products_short_desc_trgm | CREATE INDEX idx_products_short_desc_trgm ON public.products USING gin (short_description gin_trgm_ops) |
| products | idx_products_tags_gin | CREATE INDEX idx_products_tags_gin ON public.products USING gin (tags) |
| products | idx_products_title_lower_trgm | CREATE INDEX idx_products_title_lower_trgm ON public.products USING gin (lower((title)::text) gin_trgm_ops) |
| products | idx_products_title_trgm | CREATE INDEX idx_products_title_trgm ON public.products USING gin (title gin_trgm_ops) |
| products | products_pkey | CREATE UNIQUE INDEX products_pkey ON public.products USING btree (id) |
| products | [long value redacted] | CREATE INDEX [long value redacted] ON public.products USING btree (seller_id, is_featured, featured_order) WHERE (is_featured = true) |
| products | products_slug_unique | CREATE UNIQUE INDEX products_slug_unique ON public.products USING btree (slug) WHERE ((slug IS NOT NULL) AND (btrim(slug) <> '[literal redacted]'::text)) |
| profiles | idx_profiles_role | CREATE INDEX idx_profiles_role ON public.profiles USING btree (role) |
| profiles | profiles_pkey | CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id) |
| return_requests | idx_return_requests_buyer_id | CREATE INDEX idx_return_requests_buyer_id ON public.return_requests USING btree (buyer_id) |
| return_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.return_requests USING btree (requested_at DESC) |
| return_requests | idx_return_requests_seller_id | CREATE INDEX idx_return_requests_seller_id ON public.return_requests USING btree (seller_id) |
| return_requests | return_requests_order_id_key | CREATE UNIQUE INDEX return_requests_order_id_key ON public.return_requests USING btree (order_id) |
| return_requests | return_requests_pkey | CREATE UNIQUE INDEX return_requests_pkey ON public.return_requests USING btree (id) |
| return_requests | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.return_requests USING btree (request_code) WHERE (request_code IS NOT NULL) |
| return_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.return_requests USING btree (status, requested_at DESC) |
| reviews | idx_reviews_product_approved | CREATE INDEX idx_reviews_product_approved ON public.reviews USING btree (product_id, is_approved) WHERE (is_approved = true) |
| reviews | [long value redacted] | CREATE INDEX [long value redacted] ON public.reviews USING btree (moderation_status, created_at DESC) |
| reviews | reviews_order_id_key | CREATE UNIQUE INDEX reviews_order_id_key ON public.reviews USING btree (order_id) |
| reviews | reviews_pkey | CREATE UNIQUE INDEX reviews_pkey ON public.reviews USING btree (id) |
| reviews | reviews_product_id_idx | CREATE INDEX reviews_product_id_idx ON public.reviews USING btree (product_id) |
| reviews | [long value redacted] | CREATE INDEX [long value redacted] ON public.reviews USING btree (seller_id, created_at DESC) |
| search_logs | idx_search_logs_clicked | CREATE INDEX idx_search_logs_clicked ON public.search_logs USING btree (clicked_product_id) WHERE (clicked_product_id IS NOT NULL) |
| search_logs | idx_search_logs_created_at | CREATE INDEX idx_search_logs_created_at ON public.search_logs USING btree (created_at DESC) |
| search_logs | idx_search_logs_event_type | CREATE INDEX idx_search_logs_event_type ON public.search_logs USING btree (event_type, created_at DESC) WHERE (event_type IS NOT NULL) |
| search_logs | [long value redacted] | CREATE INDEX [long value redacted] ON public.search_logs USING btree (normalized_query, created_at DESC) |
| search_logs | idx_search_logs_session | CREATE INDEX idx_search_logs_session ON public.search_logs USING btree (session_id, created_at DESC) WHERE (session_id IS NOT NULL) |
| search_logs | idx_search_logs_zero_results | CREATE INDEX idx_search_logs_zero_results ON public.search_logs USING btree (created_at DESC) WHERE (result_count = 0) |
| search_logs | search_logs_pkey | CREATE UNIQUE INDEX search_logs_pkey ON public.search_logs USING btree (id) |
| search_suggestion_blocklist | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.search_suggestion_blocklist USING btree (term) |
| search_suggestion_blocklist | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.search_suggestion_blocklist USING btree (id) |
| search_synonym_groups | [long value redacted] | CREATE INDEX [long value redacted] ON public.search_synonym_groups USING gin (terms) |
| search_synonym_groups | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.search_synonym_groups USING btree (terms) |
| search_synonym_groups | search_synonym_groups_pkey | CREATE UNIQUE INDEX search_synonym_groups_pkey ON public.search_synonym_groups USING btree (id) |
| seller_api_keys | seller_api_keys_hash_uidx | CREATE UNIQUE INDEX seller_api_keys_hash_uidx ON public.seller_api_keys USING btree (key_hash) |
| seller_api_keys | seller_api_keys_pkey | CREATE UNIQUE INDEX seller_api_keys_pkey ON public.seller_api_keys USING btree (id) |
| seller_api_keys | seller_api_keys_purpose_idx | CREATE INDEX seller_api_keys_purpose_idx ON public.seller_api_keys USING btree (seller_id, purpose, status) |
| seller_api_keys | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_api_keys USING btree (seller_id, key_prefix) |
| seller_api_keys | seller_api_keys_seller_idx | CREATE INDEX seller_api_keys_seller_idx ON public.seller_api_keys USING btree (seller_id, status) |
| seller_api_message_logs | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_api_message_logs USING btree (seller_id, customer_id, created_at DESC) |
| seller_api_message_logs | seller_api_message_logs_pkey | CREATE UNIQUE INDEX seller_api_message_logs_pkey ON public.seller_api_message_logs USING btree (id) |
| seller_api_request_logs | seller_api_request_logs_key_idx | CREATE INDEX seller_api_request_logs_key_idx ON public.seller_api_request_logs USING btree (api_key_id, created_at DESC) |
| seller_api_request_logs | seller_api_request_logs_pkey | CREATE UNIQUE INDEX seller_api_request_logs_pkey ON public.seller_api_request_logs USING btree (id) |
| seller_api_request_logs | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_api_request_logs USING btree (seller_id, created_at DESC) |
| seller_coupon_redemptions | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_coupon_redemptions USING btree (buyer_id, coupon_id) |
| seller_coupon_redemptions | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_coupon_redemptions USING btree (coupon_id, created_at DESC) |
| seller_coupon_redemptions | seller_coupon_redemptions_pkey | CREATE UNIQUE INDEX seller_coupon_redemptions_pkey ON public.seller_coupon_redemptions USING btree (id) |
| seller_coupons | seller_coupons_pkey | CREATE UNIQUE INDEX seller_coupons_pkey ON public.seller_coupons USING btree (id) |
| seller_coupons | seller_coupons_seller_code_uq | CREATE UNIQUE INDEX seller_coupons_seller_code_uq ON public.seller_coupons USING btree (seller_id, lower(code)) |
| seller_coupons | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_coupons USING btree (seller_id, created_at DESC) |
| seller_coupons | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_coupons USING btree (seller_id, status) |
| seller_customers | seller_customers_pkey | CREATE UNIQUE INDEX seller_customers_pkey ON public.seller_customers USING btree (id) |
| seller_customers | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_customers USING btree (seller_id, buyer_id) WHERE (buyer_id IS NOT NULL) |
| seller_customers | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_customers USING btree (seller_id, created_at DESC) |
| seller_health_snapshots | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_health_snapshots USING btree (seller_id, snapshot_date DESC) |
| seller_health_snapshots | seller_health_snapshots_pkey | CREATE UNIQUE INDEX seller_health_snapshots_pkey ON public.seller_health_snapshots USING btree (id) |
| seller_health_snapshots | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_health_snapshots USING btree (seller_id, snapshot_date) |
| seller_mcp_connections | seller_mcp_connections_pkey | CREATE UNIQUE INDEX seller_mcp_connections_pkey ON public.seller_mcp_connections USING btree (id) |
| seller_mcp_connections | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_mcp_connections USING btree (seller_id, status) |
| seller_message_templates | seller_message_templates_pkey | CREATE UNIQUE INDEX seller_message_templates_pkey ON public.seller_message_templates USING btree (id) |
| seller_message_templates | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_message_templates USING btree (seller_id, is_active) |
| seller_password_change_requests | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_password_change_requests USING btree (id) |
| seller_password_change_requests | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_password_change_requests USING btree (user_id, created_at DESC) |
| seller_payouts | seller_payouts_payout_code_key | CREATE UNIQUE INDEX seller_payouts_payout_code_key ON public.seller_payouts USING btree (payout_code) |
| seller_payouts | seller_payouts_pkey | CREATE UNIQUE INDEX seller_payouts_pkey ON public.seller_payouts USING btree (id) |
| seller_payouts | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_payouts USING btree (seller_id, created_at DESC) |
| seller_payouts | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_payouts USING btree (status, created_at DESC) |
| seller_payouts | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_payouts USING btree (stripe_payout_id) WHERE (stripe_payout_id IS NOT NULL) |
| seller_payouts | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_payouts USING btree (stripe_transfer_id) WHERE (stripe_transfer_id IS NOT NULL) |
| seller_penalties | idx_seller_penalties_seller | CREATE INDEX idx_seller_penalties_seller ON public.seller_penalties USING btree (seller_id, created_at DESC) |
| seller_penalties | seller_penalties_pkey | CREATE UNIQUE INDEX seller_penalties_pkey ON public.seller_penalties USING btree (id) |
| seller_product_request_quotes | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_product_request_quotes USING btree (id) |
| seller_product_request_quotes | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_product_request_quotes USING btree (request_id, created_at DESC) |
| seller_product_request_quotes | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_product_request_quotes USING btree (seller_id, created_at DESC) |
| seller_product_request_settings | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_product_request_settings USING btree (seller_id) |
| seller_store_settings_edits | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_store_settings_edits USING btree (expires_at) WHERE (used_at IS NULL) |
| seller_store_settings_edits | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_store_settings_edits USING btree (id) |
| seller_store_settings_edits | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_store_settings_edits USING btree (seller_id, created_at DESC) |
| seller_support_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_support_messages USING btree (seller_id, created_at) |
| seller_support_messages | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_support_messages USING btree (seller_id) |
| seller_support_messages | seller_support_messages_pkey | CREATE UNIQUE INDEX seller_support_messages_pkey ON public.seller_support_messages USING btree (id) |
| [long value redacted] | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.[long value redacted] USING btree (seller_id) |
| seller_wallet_transactions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.seller_wallet_transactions USING btree (idempotency_key) |
| seller_wallet_transactions | seller_wallet_transactions_pkey | CREATE UNIQUE INDEX seller_wallet_transactions_pkey ON public.seller_wallet_transactions USING btree (id) |
| seller_wallet_transactions | seller_wallet_tx_payout_idx | CREATE INDEX seller_wallet_tx_payout_idx ON public.seller_wallet_transactions USING btree (related_payout_id) WHERE (related_payout_id IS NOT NULL) |
| seller_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_wallet_transactions USING btree (seller_id, created_at DESC) |
| seller_wallet_transactions | [long value redacted] | CREATE INDEX [long value redacted] ON public.seller_wallet_transactions USING btree (stripe_payout_id) WHERE (stripe_payout_id IS NOT NULL) |
| seller_wallet_transactions | seller_wallet_tx_stripe_pi_idx | CREATE INDEX seller_wallet_tx_stripe_pi_idx ON public.seller_wallet_transactions USING btree (stripe_payment_intent_id) WHERE (stripe_payment_intent_id IS NOT NULL) |
| seller_wallet_transactions | seller_wallet_tx_type_idx | CREATE INDEX seller_wallet_tx_type_idx ON public.seller_wallet_transactions USING btree (seller_id, type, created_at DESC) |
| seller_wallets | idx_seller_wallets_status | CREATE INDEX idx_seller_wallets_status ON public.seller_wallets USING btree (wallet_status) |
| seller_wallets | seller_wallets_pkey | CREATE UNIQUE INDEX seller_wallets_pkey ON public.seller_wallets USING btree (seller_id) |
| sellers | idx_sellers_admin_approval | CREATE INDEX idx_sellers_admin_approval ON public.sellers USING btree (admin_approval_status) |
| sellers | idx_sellers_email_unique | CREATE UNIQUE INDEX idx_sellers_email_unique ON public.sellers USING btree (lower(email)) WHERE (email IS NOT NULL) |
| sellers | idx_sellers_status | CREATE INDEX idx_sellers_status ON public.sellers USING btree (seller_status) |
| sellers | idx_sellers_stripe_verification | CREATE INDEX idx_sellers_stripe_verification ON public.sellers USING btree (stripe_verification_status) |
| sellers | idx_sellers_user_id | CREATE INDEX idx_sellers_user_id ON public.sellers USING btree (user_id) |
| sellers | sellers_pkey | CREATE UNIQUE INDEX sellers_pkey ON public.sellers USING btree (id) |
| sellers | sellers_store_slug_unique | CREATE UNIQUE INDEX sellers_store_slug_unique ON public.sellers USING btree (store_slug) WHERE ((store_slug IS NOT NULL) AND (btrim(store_slug) <> '[literal redacted]'::text)) |
| sellers | sellers_user_id_key | CREATE UNIQUE INDEX sellers_user_id_key ON public.sellers USING btree (user_id) |
| shipment_trackings | shipment_trackings_order_id_idx | CREATE INDEX shipment_trackings_order_id_idx ON public.shipment_trackings USING btree (order_id) |
| shipment_trackings | shipment_trackings_pkey | CREATE UNIQUE INDEX shipment_trackings_pkey ON public.shipment_trackings USING btree (id) |
| shipment_trackings | shipment_trackings_status_idx | CREATE INDEX shipment_trackings_status_idx ON public.shipment_trackings USING btree (status) |
| shipment_trackings | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.shipment_trackings USING btree (tracking_number) |
| shipment_trackings | [long value redacted] | CREATE INDEX [long value redacted] ON public.shipment_trackings USING btree (updated_at DESC) |
| site_visitor_sessions | [long value redacted] | CREATE INDEX [long value redacted] ON public.site_visitor_sessions USING btree (session_date) |
| site_visitor_sessions | site_visitor_sessions_pkey | CREATE UNIQUE INDEX site_visitor_sessions_pkey ON public.site_visitor_sessions USING btree (visitor_key, session_date) |
| stripe_webhook_events | stripe_webhook_events_pkey | CREATE UNIQUE INDEX stripe_webhook_events_pkey ON public.stripe_webhook_events USING btree (id) |
| stripe_webhook_events | [long value redacted] | CREATE INDEX [long value redacted] ON public.stripe_webhook_events USING btree (status, received_at DESC) |
| stripe_webhook_events | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.stripe_webhook_events USING btree (stripe_event_id) |
| stripe_webhook_events | [long value redacted] | CREATE INDEX [long value redacted] ON public.stripe_webhook_events USING btree (event_type, received_at DESC) |
| tax_rates | idx_tax_rates_country | CREATE INDEX idx_tax_rates_country ON public.tax_rates USING btree (country_code) |
| tax_rates | tax_rates_nat_country_key | CREATE UNIQUE INDEX tax_rates_nat_country_key ON public.tax_rates USING btree (country_code) WHERE (state_code IS NULL) |
| tax_rates | tax_rates_pkey | CREATE UNIQUE INDEX tax_rates_pkey ON public.tax_rates USING btree (id) |
| tax_rates | tax_rates_us_state_key | CREATE UNIQUE INDEX tax_rates_us_state_key ON public.tax_rates USING btree (country_code, state_code) WHERE (state_code IS NOT NULL) |
| tracking_events | tracking_events_pkey | CREATE UNIQUE INDEX tracking_events_pkey ON public.tracking_events USING btree (id) |
| tracking_verifications | [long value redacted] | CREATE INDEX [long value redacted] ON public.tracking_verifications USING btree (status, created_at DESC) |
| tracking_verifications | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.tracking_verifications USING btree (order_id) |
| tracking_verifications | tracking_verifications_pkey | CREATE UNIQUE INDEX tracking_verifications_pkey ON public.tracking_verifications USING btree (id) |
| us_states | idx_us_states_code | CREATE INDEX idx_us_states_code ON public.us_states USING btree (code) |
| us_states | us_states_pkey | CREATE UNIQUE INDEX us_states_pkey ON public.us_states USING btree (code) |
| user_oauth_connections | user_oauth_connections_pkey | CREATE UNIQUE INDEX user_oauth_connections_pkey ON public.user_oauth_connections USING btree (id) |
| user_oauth_connections | [long value redacted] | CREATE INDEX [long value redacted] ON public.user_oauth_connections USING btree (user_id) |
| user_oauth_connections | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.user_oauth_connections USING btree (user_id, provider) |
| user_security_activity | user_security_activity_pkey | CREATE UNIQUE INDEX user_security_activity_pkey ON public.user_security_activity USING btree (id) |
| user_security_activity | [long value redacted] | CREATE INDEX [long value redacted] ON public.user_security_activity USING btree (user_id, created_at DESC) |
| user_security_codes | user_security_codes_pkey | CREATE UNIQUE INDEX user_security_codes_pkey ON public.user_security_codes USING btree (id) |
| user_security_codes | [long value redacted] | CREATE INDEX [long value redacted] ON public.user_security_codes USING btree (user_id, purpose) |
| user_sessions | user_sessions_fingerprint_idx | CREATE INDEX user_sessions_fingerprint_idx ON public.user_sessions USING btree (user_id, device_fingerprint) WHERE (device_fingerprint IS NOT NULL) |
| user_sessions | [long value redacted] | CREATE UNIQUE INDEX [long value redacted] ON public.user_sessions USING btree (user_id) WHERE (is_original_device = true) |
| user_sessions | user_sessions_pkey | CREATE UNIQUE INDEX user_sessions_pkey ON public.user_sessions USING btree (id) |
| user_sessions | user_sessions_user_active_idx | CREATE INDEX user_sessions_user_active_idx ON public.user_sessions USING btree (user_id, is_revoked, last_active_at DESC) |
| user_sessions | user_sessions_user_id_idx | CREATE INDEX user_sessions_user_id_idx ON public.user_sessions USING btree (user_id) |
| users | users_email_key | CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email) |
| users | users_pkey | CREATE UNIQUE INDEX users_pkey ON public.users USING btree (id) |

## RLS policies

| Table | Policy | Command | Permissive | Roles | USING expression | WITH CHECK expression |
| --- | --- | --- | --- | --- | --- | --- |
| admin_audit_logs | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| admins | admins_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| buyer_addresses | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| buyer_deal_requests | buyer_deal_requests_insert | INSERT | PERMISSIVE | authenticated |  | (is_platform_admin() OR (buyer_user_id IS NULL) OR (buyer_user_id = auth.uid())) |
| buyer_deal_requests | buyer_deal_requests_select | SELECT | PERMISSIVE | authenticated | (is_platform_admin() OR (buyer_user_id = auth.uid()) OR (notify_sellers = true)) |  |
| buyer_deal_requests | buyer_deal_requests_update | UPDATE | PERMISSIVE | authenticated | (is_platform_admin() OR (buyer_user_id = auth.uid())) | (is_platform_admin() OR (buyer_user_id = auth.uid())) |
| buyer_wallet_transactions | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| buyer_wallets | buyer_wallets_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| buyers | buyers_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| buyers | buyers_insert | INSERT | PERMISSIVE | authenticated |  | ((user_id = auth.uid()) OR is_platform_admin()) |
| buyers | buyers_select | SELECT | PERMISSIVE | authenticated | ((user_id = auth.uid()) OR is_platform_admin()) |  |
| buyers | buyers_update | UPDATE | PERMISSIVE | authenticated | ((user_id = auth.uid()) OR is_platform_admin()) | ((user_id = auth.uid()) OR is_platform_admin()) |
| chat_messages | [long value redacted] | SELECT | PERMISSIVE | authenticated | (EXISTS ( SELECT 1    FROM chat_room r   WHERE ((r.id = chat_messages.room_id) AND ((r.buyer_id = auth.uid()) OR (r.seller_id = auth.uid()))))) |  |
| chat_room | chat_room_participant_select | SELECT | PERMISSIVE | authenticated | ((buyer_id = auth.uid()) OR (seller_id = auth.uid())) |  |
| commission_settings | commission_settings_public_read | SELECT | PERMISSIVE | public | true |  |
| countries | countries_admin_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| countries | countries_admin_insert | INSERT | PERMISSIVE | authenticated |  | is_platform_admin() |
| countries | countries_admin_update | UPDATE | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| countries | countries_public_select | SELECT | PERMISSIVE | anon, authenticated | true |  |
| countries | countries_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| country_tax_ledger | country_tax_ledger_service_all | ALL | PERMISSIVE | service_role | true | true |
| currency_rates | currency_rates_admin_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| currency_rates | currency_rates_admin_insert | INSERT | PERMISSIVE | authenticated |  | is_platform_admin() |
| currency_rates | currency_rates_admin_update | UPDATE | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| currency_rates | currency_rates_public_read | SELECT | PERMISSIVE | public | true |  |
| currency_rates | currency_rates_public_select | SELECT | PERMISSIVE | anon, authenticated | true |  |
| currency_rates | currency_rates_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| deal_items | deal_items_delete | DELETE | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) |  |
| deal_items | deal_items_insert | INSERT | PERMISSIVE | authenticated |  | ((seller_id = auth.uid()) OR is_platform_admin()) |
| deal_items | deal_items_select | SELECT | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) |  |
| deal_items | deal_items_update | UPDATE | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) | ((seller_id = auth.uid()) OR is_platform_admin()) |
| deal_offers | deal_offers_delete | DELETE | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) |  |
| deal_offers | deal_offers_insert | INSERT | PERMISSIVE | authenticated |  | ((seller_id = auth.uid()) OR is_platform_admin()) |
| deal_offers | deal_offers_select | SELECT | PERMISSIVE | authenticated | (is_platform_admin() OR (seller_id = auth.uid()) OR (EXISTS ( SELECT 1    FROM buyer_deal_requests d   WHERE ((d.id = deal_offers.deal_id) AND (d.buyer_user_id = auth.uid()))))) |  |
| deal_offers | deal_offers_update | UPDATE | PERMISSIVE | authenticated | (is_platform_admin() OR (seller_id = auth.uid()) OR (EXISTS ( SELECT 1    FROM buyer_deal_requests d   WHERE ((d.id = deal_offers.deal_id) AND (d.buyer_user_id = auth.uid()))))) | (is_platform_admin() OR (seller_id = auth.uid()) OR (EXISTS ( SELECT 1    FROM buyer_deal_requests d   WHERE ((d.id = deal_offers.deal_id) AND (d.buyer_user_id = auth.uid()))))) |
| deal_share_items | deal_share_items_select | SELECT | PERMISSIVE | authenticated | (is_platform_admin() OR (EXISTS ( SELECT 1    FROM deal_shares s   WHERE ((s.id = deal_share_items.share_id) AND (s.reseller_buyer_id = auth.uid()))))) |  |
| deal_share_wallet_transactions | deal_share_wallet_tx_select | SELECT | PERMISSIVE | authenticated | (is_platform_admin() OR (reseller_buyer_id = auth.uid())) |  |
| deal_shares | deal_shares_select | SELECT | PERMISSIVE | authenticated | (is_platform_admin() OR (reseller_buyer_id = auth.uid())) |  |
| home_hero_banners | home_hero_banners_public_read | SELECT | PERMISSIVE | public | (is_enabled = true) |  |
| mcp_oauth_auth_codes | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| mcp_oauth_clients | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| mcp_oauth_tokens | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| notifications | notifications_owner_select | SELECT | PERMISSIVE | authenticated | (user_id = auth.uid()) |  |
| notifications | notifications_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| orders | orders_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| orders | orders_insert | INSERT | PERMISSIVE | authenticated |  | ((buyer_id = auth.uid()) OR (seller_id = auth.uid()) OR is_platform_admin()) |
| orders | orders_select | SELECT | PERMISSIVE | authenticated | ((buyer_id = auth.uid()) OR (seller_id = auth.uid()) OR is_platform_admin()) |  |
| orders | orders_update | UPDATE | PERMISSIVE | authenticated | ((buyer_id = auth.uid()) OR (seller_id = auth.uid()) OR is_platform_admin()) | ((buyer_id = auth.uid()) OR (seller_id = auth.uid()) OR is_platform_admin()) |
| otp_codes | otp_codes_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| otp_codes | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| payout_order_items | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| payout_schedule_settings | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| platform_settings | platform_settings_public_read | SELECT | PERMISSIVE | public | true |  |
| products | products_delete | DELETE | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) |  |
| products | products_insert | INSERT | PERMISSIVE | authenticated |  | ((seller_id = auth.uid()) OR is_platform_admin()) |
| products | products_select | SELECT | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin() OR ((is_active = true) AND (is_removed = false) AND (approval_status = '[literal redacted]'::text))) |  |
| products | products_update | UPDATE | PERMISSIVE | authenticated | ((seller_id = auth.uid()) OR is_platform_admin()) | ((seller_id = auth.uid()) OR is_platform_admin()) |
| profiles | profiles_delete_admin | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| profiles | profiles_insert_self_buyer | INSERT | PERMISSIVE | authenticated |  | ((id = auth.uid()) AND (role = ANY (ARRAY['[literal redacted]'::text, '[literal redacted]'::text]))) |
| profiles | profiles_select_authenticated | SELECT | PERMISSIVE | authenticated | ((id = auth.uid()) OR is_platform_admin()) |  |
| profiles | profiles_update_authenticated | UPDATE | PERMISSIVE | authenticated | ((id = auth.uid()) OR is_platform_admin()) | (id = auth.uid()) |
| reviews | reviews_authenticated | ALL | PERMISSIVE | authenticated | (is_platform_admin() OR (buyer_id = auth.uid()) OR (seller_id = auth.uid())) | (is_platform_admin() OR (buyer_id = auth.uid())) |
| search_logs | search_logs_admin_all | ALL | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| search_logs | search_logs_admin_select | SELECT | PERMISSIVE | authenticated | is_platform_admin() |  |
| search_suggestion_blocklist | [long value redacted] | ALL | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| search_suggestion_blocklist | [long value redacted] | SELECT | PERMISSIVE | anon, authenticated | true |  |
| search_synonym_groups | [long value redacted] | ALL | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| search_synonym_groups | search_synonym_groups_select | SELECT | PERMISSIVE | anon, authenticated | true |  |
| seller_api_keys | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_api_message_logs | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_api_request_logs | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_mcp_connections | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_password_change_requests | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_payouts | seller_payouts_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| seller_store_settings_edits | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_support_messages | [long value redacted] | SELECT | PERMISSIVE | authenticated | (seller_id = auth.uid()) |  |
| [long value redacted] | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_wallet_transactions | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| seller_wallets | seller_wallets_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| sellers | sellers_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| sellers | sellers_insert | INSERT | PERMISSIVE | authenticated |  | ((user_id = auth.uid()) OR is_platform_admin()) |
| sellers | sellers_select | SELECT | PERMISSIVE | authenticated | ((user_id = auth.uid()) OR is_platform_admin()) |  |
| sellers | sellers_update | UPDATE | PERMISSIVE | authenticated | ((user_id = auth.uid()) OR is_platform_admin()) | ((user_id = auth.uid()) OR is_platform_admin()) |
| shipment_trackings | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| site_visitor_sessions | [long value redacted] | SELECT | PERMISSIVE | authenticated | is_platform_admin() |  |
| site_visitor_sessions | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| stripe_webhook_events | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| tax_rates | tax_rates_admin_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| tax_rates | tax_rates_admin_insert | INSERT | PERMISSIVE | authenticated |  | is_platform_admin() |
| tax_rates | tax_rates_admin_update | UPDATE | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| tax_rates | tax_rates_public_read | SELECT | PERMISSIVE | public | true |  |
| tax_rates | tax_rates_public_select | SELECT | PERMISSIVE | anon, authenticated | true |  |
| tax_rates | tax_rates_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| tracking_events | tracking_events_admin_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| tracking_events | tracking_events_admin_insert | INSERT | PERMISSIVE | authenticated |  | is_platform_admin() |
| tracking_events | tracking_events_admin_update | UPDATE | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| tracking_events | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| us_states | us_states_admin_delete | DELETE | PERMISSIVE | authenticated | is_platform_admin() |  |
| us_states | us_states_admin_insert | INSERT | PERMISSIVE | authenticated |  | is_platform_admin() |
| us_states | us_states_admin_update | UPDATE | PERMISSIVE | authenticated | is_platform_admin() | is_platform_admin() |
| us_states | us_states_public_select | SELECT | PERMISSIVE | anon, authenticated | true |  |
| us_states | us_states_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| user_oauth_connections | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_oauth_connections | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_security_activity | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_security_activity | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_security_codes | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_security_codes | [long value redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_sessions | [key redacted] | ALL | PERMISSIVE | service_role | true | true |
| user_sessions | user_sessions_service_role_all | ALL | PERMISSIVE | service_role | true | true |
| users | users_service_role_all | ALL | PERMISSIVE | service_role | true | true |

## Functions and RPCs

| Function | Arguments | Returns | Language | Kind | Security definer | Volatility | Pinned search_path |
| --- | --- | --- | --- | --- | --- | --- | --- |
| public.[long value redacted] | p_edit_id uuid, p_seller_id uuid | jsonb | plpgsql | function/RPC | true | v | true |
| public.[long value redacted] |  | jsonb | plpgsql | function/RPC | true | v | true |
| public.get_product_sold_history | p_product_id text, p_limit integer | TABLE(purchased_at timestamp with time zone, quantity integer) | sql | function/RPC | false | s | true |
| public.gin_extract_query_trgm | text, internal, smallint, internal, internal, internal, internal | internal | c | function/RPC | false | i | false |
| public.gin_extract_value_trgm | text, internal | internal | c | function/RPC | false | i | false |
| public.gin_trgm_consistent | internal, smallint, text, integer, internal, internal, internal, internal | boolean | c | function/RPC | false | i | false |
| public.gin_trgm_triconsistent | internal, smallint, text, integer, internal, internal, internal | "char" | c | function/RPC | false | i | false |
| public.gtrgm_compress | internal | internal | c | function/RPC | false | i | false |
| public.gtrgm_consistent | internal, text, smallint, oid, internal | boolean | c | function/RPC | false | i | false |
| public.gtrgm_decompress | internal | internal | c | function/RPC | false | i | false |
| public.gtrgm_distance | internal, text, smallint, oid, internal | double precision | c | function/RPC | false | i | false |
| public.gtrgm_in | cstring | gtrgm | c | function/RPC | false | i | false |
| public.gtrgm_options | internal | void | c | function/RPC | false | i | false |
| public.gtrgm_out | gtrgm | cstring | c | function/RPC | false | i | false |
| public.gtrgm_penalty | internal, internal, internal | internal | c | function/RPC | false | i | false |
| public.gtrgm_picksplit | internal, internal | internal | c | function/RPC | false | i | false |
| public.gtrgm_same | gtrgm, gtrgm, internal | internal | c | function/RPC | false | i | false |
| public.gtrgm_union | internal, internal | gtrgm | c | function/RPC | false | i | false |
| public.increment_product_click_count | p_product_id uuid | void | plpgsql | function/RPC | true | v | true |
| public.is_platform_admin |  | boolean | sql | function/RPC | true | s | true |
| public.next_buyer_product_request_code |  | text | plpgsql | function/RPC | false | v | false |
| public.products_build_search_tsv | p_title text, p_category text, p_tags text[], p_seller_listing_meta jsonb, p_short_description text, p_description text | tsvector | sql | function/RPC | false | s | false |
| public.products_search_tsv_trigger |  | trigger | plpgsql | function/RPC | false | v | false |
| public.[long value redacted] |  | trigger | plpgsql | function/RPC | false | v | true |
| public.refresh_product_search_vocab |  | void | plpgsql | function/RPC | true | v | true |
| public.search_all_words_in_text | p_text text, p_words text[] | boolean | sql | function/RPC | false | s | false |
| public.search_apparel_canonical | p_word text | text | sql | function/RPC | false | i | false |
| public.search_build_and_prefix_tsquery | p_words text[] | tsquery | plpgsql | function/RPC | false | s | false |
| public.search_compact | p_text text | text | sql | function/RPC | false | i | false |
| public.search_correct_word | p_word text, p_threshold double precision | text | plpgsql | function/RPC | false | s | false |
| public.search_correct_words | p_words text[], p_threshold double precision | text[] | plpgsql | function/RPC | false | s | false |
| public.search_expand_word | p_word text | text[] | sql | function/RPC | false | s | false |
| public.search_fold_text | p_text text | text | sql | function/RPC | false | i | false |
| public.search_keyword_suggest | p_query text, p_limit integer | TABLE(suggestion text, suggestion_type text, product_count integer, score double precision, db_ms double precision) | plpgsql | function/RPC | true | s | true |
| public.search_normalize_words | p_query text | text[] | sql | function/RPC | false | i | false |
| public.search_phrase_in_title | p_title text, p_qnorm text | boolean | sql | function/RPC | false | i | false |
| public.search_products_ranked | p_query text, p_category text, p_max_price numeric, p_limit integer, p_offset integer, p_min_rank double precision, p_relaxed_min_rank double precision, p_relax_threshold integer, p_boost_exact_title double precision, p_boost_title_prefix double precision, p_boost_category double precision, p_boost_ | TABLE(product_id uuid, rank_score double precision, match_source text, corrected_query text) | plpgsql | function/RPC | true | s | true |
| public.search_suggest_canon_key | p_text text | text | sql | function/RPC | false | i | false |
| public.search_title_word_hits | p_title text, p_words text[] | integer | sql | function/RPC | false | s | false |
| public.search_vocab_is_stopword | p_word text | boolean | sql | function/RPC | false | i | false |
| public.search_word_trgm_score | p_word text, p_title text | double precision | sql | function/RPC | false | s | false |
| public.set_limit | real | real | c | function/RPC | false | v | false |
| public.show_limit |  | real | c | function/RPC | false | s | false |
| public.show_trgm | text | text[] | c | function/RPC | false | i | false |
| public.similarity | text, text | real | c | function/RPC | false | i | false |
| public.similarity_dist | text, text | real | c | function/RPC | false | i | false |
| public.similarity_op | text, text | boolean | c | function/RPC | false | s | false |
| public.strict_word_similarity | text, text | real | c | function/RPC | false | i | false |
| public.[long value redacted] | text, text | boolean | c | function/RPC | false | s | false |
| public.[long value redacted] | text, text | real | c | function/RPC | false | i | false |
| public.strict_word_similarity_dist_op | text, text | real | c | function/RPC | false | i | false |
| public.strict_word_similarity_op | text, text | boolean | c | function/RPC | false | s | false |
| public.update_blog_posts_updated_at |  | trigger | plpgsql | function/RPC | false | v | false |
| public.word_similarity | text, text | real | c | function/RPC | false | i | false |
| public.word_similarity_commutator_op | text, text | boolean | c | function/RPC | false | s | false |
| public.[long value redacted] | text, text | real | c | function/RPC | false | i | false |
| public.word_similarity_dist_op | text, text | real | c | function/RPC | false | i | false |
| public.word_similarity_op | text, text | boolean | c | function/RPC | false | s | false |

## Triggers

| Table | Trigger | Function | Definition |
| --- | --- | --- | --- |
| blog_posts | blog_posts_updated_at | public.update_blog_posts_updated_at | CREATE TRIGGER blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_blog_posts_updated_at() |
| products | trg_products_search_tsv | public.products_search_tsv_trigger | CREATE TRIGGER trg_products_search_tsv BEFORE INSERT OR UPDATE OF title, category, tags, seller_listing_meta, short_description, description ON products FOR EACH ROW EXECUTE FUNCTION products_search_tsv_trigger() |
| profiles | [long value redacted] | public.[long value redacted] | CREATE TRIGGER [long value redacted] BEFORE INSERT OR UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION [long value redacted]() |

## Views

| View | Materialized | Definition |
| --- | --- | --- |
| country_settings | false | SELECT cr.country_code,     cr.currency_code,     cr.exchange_rate,     cr.buffer_percentage,     COALESCE(tr.tax_rate, 0::numeric) AS tax_rate,     cr.updated_at AS rates_updated_at,     tr.updated_at AS tax_updated_at    FROM currency_rates cr      LEFT JOIN tax_rates tr ON tr.country_code = cr.c |
| product_sales_90d | false | SELECT oi.product_id,     count(*)::integer AS units_sold_90d    FROM order_items oi      JOIN orders o ON o.id = oi.order_id   WHERE oi.product_id IS NOT NULL AND o.created_at >= (now() - '[literal redacted]'::interval) AND (lower(COALESCE(o.status, '[literal redacted]'::character varying)::text) |
| product_search_vocab | true | WITH buyer_products AS (          SELECT p.title,             p.category,             p.tags,             p.seller_listing_meta            FROM products p           WHERE p.is_active = true AND (p.is_removed = false OR p.is_removed IS NULL) AND p.approval_status = '[literal redacted]'::text |

## Enums

_None found._

## Supabase dependencies and grants

### auth.uid(), auth.jwt(), auth.users references

| Object | Reference |
| --- | --- |
| auth.identities.identities_user_id_fkey | foreign key to auth.users |
| auth.mfa_factors.mfa_factors_user_id_fkey | foreign key to auth.users |
| auth.mfa_recovery_code_sets.[long value redacted] | foreign key to auth.users |
| auth.oauth_authorizations.[long value redacted] | foreign key to auth.users |
| auth.oauth_consents.oauth_consents_user_id_fkey | foreign key to auth.users |
| auth.one_time_tokens.one_time_tokens_user_id_fkey | foreign key to auth.users |
| auth.scim_users.scim_users_user_id_fkey | foreign key to auth.users |
| auth.sessions.sessions_user_id_fkey | foreign key to auth.users |
| auth.webauthn_challenges.[long value redacted] | foreign key to auth.users |
| auth.webauthn_credentials.[long value redacted] | foreign key to auth.users |
| function public.is_platform_admin() | auth.uid() |
| policy public.buyer_deal_requests.buyer_deal_requests_insert | auth.uid() |
| policy public.buyer_deal_requests.buyer_deal_requests_select | auth.uid() |
| policy public.buyer_deal_requests.buyer_deal_requests_update | auth.uid() |
| policy public.buyers.buyers_insert | auth.uid() |
| policy public.buyers.buyers_select | auth.uid() |
| policy public.buyers.buyers_update | auth.uid() |
| policy public.chat_messages.[long value redacted] | auth.uid() |
| policy public.chat_room.chat_room_participant_select | auth.uid() |
| policy public.deal_items.deal_items_delete | auth.uid() |
| policy public.deal_items.deal_items_insert | auth.uid() |
| policy public.deal_items.deal_items_select | auth.uid() |
| policy public.deal_items.deal_items_update | auth.uid() |
| policy public.deal_offers.deal_offers_delete | auth.uid() |
| policy public.deal_offers.deal_offers_insert | auth.uid() |
| policy public.deal_offers.deal_offers_select | auth.uid() |
| policy public.deal_offers.deal_offers_update | auth.uid() |
| policy public.deal_share_items.deal_share_items_select | auth.uid() |
| policy public.deal_share_wallet_transactions.deal_share_wallet_tx_select | auth.uid() |
| policy public.deal_shares.deal_shares_select | auth.uid() |
| policy public.notifications.notifications_owner_select | auth.uid() |
| policy public.orders.orders_insert | auth.uid() |
| policy public.orders.orders_select | auth.uid() |
| policy public.orders.orders_update | auth.uid() |
| policy public.products.products_delete | auth.uid() |
| policy public.products.products_insert | auth.uid() |
| policy public.products.products_select | auth.uid() |
| policy public.products.products_update | auth.uid() |
| policy public.profiles.profiles_insert_self_buyer | auth.uid() |
| policy public.profiles.profiles_select_authenticated | auth.uid() |
| policy public.profiles.profiles_update_authenticated | auth.uid() |
| policy public.reviews.reviews_authenticated | auth.uid() |
| policy public.seller_support_messages.[long value redacted] | auth.uid() |
| policy public.sellers.sellers_insert | auth.uid() |
| policy public.sellers.sellers_select | auth.uid() |
| policy public.sellers.sellers_update | auth.uid() |

### Supabase role presence and public-schema grants

| Role | Exists | Schema USAGE | Schema CREATE |
| --- | --- | --- | --- |
| anon | true | true | false |
| authenticated | true | true | false |
| service_role | true | true | false |

### Table, view, function, and sequence grants

| Role | Object | Type | Privilege |
| --- | --- | --- | --- |
| anon | [long value redacted] | FUNCTION | EXECUTE |
| anon | get_product_sold_history | FUNCTION | EXECUTE |
| anon | gin_extract_query_trgm | FUNCTION | EXECUTE |
| anon | gin_extract_value_trgm | FUNCTION | EXECUTE |
| anon | gin_trgm_consistent | FUNCTION | EXECUTE |
| anon | gin_trgm_triconsistent | FUNCTION | EXECUTE |
| anon | gtrgm_compress | FUNCTION | EXECUTE |
| anon | gtrgm_consistent | FUNCTION | EXECUTE |
| anon | gtrgm_decompress | FUNCTION | EXECUTE |
| anon | gtrgm_distance | FUNCTION | EXECUTE |
| anon | gtrgm_in | FUNCTION | EXECUTE |
| anon | gtrgm_options | FUNCTION | EXECUTE |
| anon | gtrgm_out | FUNCTION | EXECUTE |
| anon | gtrgm_penalty | FUNCTION | EXECUTE |
| anon | gtrgm_picksplit | FUNCTION | EXECUTE |
| anon | gtrgm_same | FUNCTION | EXECUTE |
| anon | gtrgm_union | FUNCTION | EXECUTE |
| anon | increment_product_click_count | FUNCTION | EXECUTE |
| anon | is_platform_admin | FUNCTION | EXECUTE |
| anon | next_buyer_product_request_code | FUNCTION | EXECUTE |
| anon | products_build_search_tsv | FUNCTION | EXECUTE |
| anon | products_search_tsv_trigger | FUNCTION | EXECUTE |
| anon | [long value redacted] | FUNCTION | EXECUTE |
| anon | refresh_product_search_vocab | FUNCTION | EXECUTE |
| anon | search_all_words_in_text | FUNCTION | EXECUTE |
| anon | search_apparel_canonical | FUNCTION | EXECUTE |
| anon | search_build_and_prefix_tsquery | FUNCTION | EXECUTE |
| anon | search_compact | FUNCTION | EXECUTE |
| anon | search_correct_word | FUNCTION | EXECUTE |
| anon | search_correct_words | FUNCTION | EXECUTE |
| anon | search_expand_word | FUNCTION | EXECUTE |
| anon | search_fold_text | FUNCTION | EXECUTE |
| anon | search_keyword_suggest | FUNCTION | EXECUTE |
| anon | search_normalize_words | FUNCTION | EXECUTE |
| anon | search_phrase_in_title | FUNCTION | EXECUTE |
| anon | search_products_ranked | FUNCTION | EXECUTE |
| anon | search_suggest_canon_key | FUNCTION | EXECUTE |
| anon | search_title_word_hits | FUNCTION | EXECUTE |
| anon | search_vocab_is_stopword | FUNCTION | EXECUTE |
| anon | search_word_trgm_score | FUNCTION | EXECUTE |
| anon | set_limit | FUNCTION | EXECUTE |
| anon | show_limit | FUNCTION | EXECUTE |
| anon | show_trgm | FUNCTION | EXECUTE |
| anon | similarity | FUNCTION | EXECUTE |
| anon | similarity_dist | FUNCTION | EXECUTE |
| anon | similarity_op | FUNCTION | EXECUTE |
| anon | strict_word_similarity | FUNCTION | EXECUTE |
| anon | [long value redacted] | FUNCTION | EXECUTE |
| anon | [long value redacted] | FUNCTION | EXECUTE |
| anon | strict_word_similarity_dist_op | FUNCTION | EXECUTE |
| anon | strict_word_similarity_op | FUNCTION | EXECUTE |
| anon | update_blog_posts_updated_at | FUNCTION | EXECUTE |
| anon | word_similarity | FUNCTION | EXECUTE |
| anon | word_similarity_commutator_op | FUNCTION | EXECUTE |
| anon | [long value redacted] | FUNCTION | EXECUTE |
| anon | word_similarity_dist_op | FUNCTION | EXECUTE |
| anon | word_similarity_op | FUNCTION | EXECUTE |
| anon | accepted_offers | TABLE/VIEW | SELECT |
| anon | agreement_acceptances | TABLE/VIEW | SELECT |
| anon | agreement_templates | TABLE/VIEW | SELECT |
| anon | agreement_versions | TABLE/VIEW | SELECT |
| anon | blog_posts | TABLE/VIEW | SELECT |
| anon | brand_approval_requests | TABLE/VIEW | SELECT |
| anon | buyer_cart_items | TABLE/VIEW | SELECT |
| anon | buyer_deal_requests | TABLE/VIEW | SELECT |
| anon | buyer_engagement_items | TABLE/VIEW | SELECT |
| anon | [long value redacted] | TABLE/VIEW | SELECT |
| anon | buyer_product_requests | TABLE/VIEW | SELECT |
| anon | buyer_stats | TABLE/VIEW | SELECT |
| anon | buyer_support_messages | TABLE/VIEW | SELECT |
| anon | buyer_tier_history | TABLE/VIEW | SELECT |
| anon | buyer_wishlist_items | TABLE/VIEW | SELECT |
| anon | cancellation_messages | TABLE/VIEW | DELETE |
| anon | cancellation_messages | TABLE/VIEW | INSERT |
| anon | cancellation_messages | TABLE/VIEW | REFERENCES |
| anon | cancellation_messages | TABLE/VIEW | SELECT |
| anon | cancellation_messages | TABLE/VIEW | TRIGGER |
| anon | cancellation_messages | TABLE/VIEW | TRUNCATE |
| anon | cancellation_messages | TABLE/VIEW | UPDATE |
| anon | chat_messages | TABLE/VIEW | DELETE |
| anon | chat_messages | TABLE/VIEW | INSERT |
| anon | chat_messages | TABLE/VIEW | REFERENCES |
| anon | chat_messages | TABLE/VIEW | SELECT |
| anon | chat_messages | TABLE/VIEW | TRIGGER |
| anon | chat_messages | TABLE/VIEW | TRUNCATE |
| anon | chat_messages | TABLE/VIEW | UPDATE |
| anon | chat_room | TABLE/VIEW | DELETE |
| anon | chat_room | TABLE/VIEW | INSERT |
| anon | chat_room | TABLE/VIEW | REFERENCES |
| anon | chat_room | TABLE/VIEW | SELECT |
| anon | chat_room | TABLE/VIEW | TRIGGER |
| anon | chat_room | TABLE/VIEW | TRUNCATE |
| anon | chat_room | TABLE/VIEW | UPDATE |
| anon | commission_settings | TABLE/VIEW | DELETE |
| anon | commission_settings | TABLE/VIEW | INSERT |
| anon | commission_settings | TABLE/VIEW | REFERENCES |
| anon | commission_settings | TABLE/VIEW | SELECT |
| anon | commission_settings | TABLE/VIEW | TRIGGER |
| anon | commission_settings | TABLE/VIEW | TRUNCATE |
| anon | commission_settings | TABLE/VIEW | UPDATE |
| anon | complaint_admin_replies | TABLE/VIEW | SELECT |
| anon | complaints | TABLE/VIEW | SELECT |
| anon | countries | TABLE/VIEW | DELETE |
| anon | countries | TABLE/VIEW | INSERT |
| anon | countries | TABLE/VIEW | REFERENCES |
| anon | countries | TABLE/VIEW | SELECT |
| anon | countries | TABLE/VIEW | TRIGGER |
| anon | countries | TABLE/VIEW | TRUNCATE |
| anon | countries | TABLE/VIEW | UPDATE |
| anon | country_settings | TABLE/VIEW | DELETE |
| anon | country_settings | TABLE/VIEW | INSERT |
| anon | country_settings | TABLE/VIEW | REFERENCES |
| anon | country_settings | TABLE/VIEW | SELECT |
| anon | country_settings | TABLE/VIEW | TRIGGER |
| anon | country_settings | TABLE/VIEW | TRUNCATE |
| anon | country_settings | TABLE/VIEW | UPDATE |
| anon | currency_rates | TABLE/VIEW | DELETE |
| anon | currency_rates | TABLE/VIEW | INSERT |
| anon | currency_rates | TABLE/VIEW | REFERENCES |
| anon | currency_rates | TABLE/VIEW | SELECT |
| anon | currency_rates | TABLE/VIEW | TRIGGER |
| anon | currency_rates | TABLE/VIEW | TRUNCATE |
| anon | currency_rates | TABLE/VIEW | UPDATE |
| anon | deal_items | TABLE/VIEW | SELECT |
| anon | deal_offers | TABLE/VIEW | SELECT |
| anon | deal_share_items | TABLE/VIEW | SELECT |
| anon | deal_share_wallet_transactions | TABLE/VIEW | SELECT |
| anon | deal_shares | TABLE/VIEW | SELECT |
| anon | dispute_activity_log | TABLE/VIEW | SELECT |
| anon | dispute_messages | TABLE/VIEW | SELECT |
| anon | disputes | TABLE/VIEW | SELECT |
| anon | email_logs | TABLE/VIEW | SELECT |
| anon | email_templates | TABLE/VIEW | SELECT |
| anon | home_hero_banners | TABLE/VIEW | DELETE |
| anon | home_hero_banners | TABLE/VIEW | INSERT |
| anon | home_hero_banners | TABLE/VIEW | REFERENCES |
| anon | home_hero_banners | TABLE/VIEW | SELECT |
| anon | home_hero_banners | TABLE/VIEW | TRIGGER |
| anon | home_hero_banners | TABLE/VIEW | TRUNCATE |
| anon | home_hero_banners | TABLE/VIEW | UPDATE |
| anon | notifications | TABLE/VIEW | SELECT |
| anon | offer_history | TABLE/VIEW | SELECT |
| anon | offers | TABLE/VIEW | SELECT |
| anon | order_items | TABLE/VIEW | SELECT |
| anon | order_status_history | TABLE/VIEW | SELECT |
| anon | paid_promotions | TABLE/VIEW | SELECT |
| anon | platform_settings | TABLE/VIEW | DELETE |
| anon | platform_settings | TABLE/VIEW | INSERT |
| anon | platform_settings | TABLE/VIEW | REFERENCES |
| anon | platform_settings | TABLE/VIEW | SELECT |
| anon | platform_settings | TABLE/VIEW | TRIGGER |
| anon | platform_settings | TABLE/VIEW | TRUNCATE |
| anon | platform_settings | TABLE/VIEW | UPDATE |
| anon | return_requests | TABLE/VIEW | SELECT |
| anon | reviews | TABLE/VIEW | SELECT |
| anon | search_logs | TABLE/VIEW | SELECT |
| anon | search_suggestion_blocklist | TABLE/VIEW | DELETE |
| anon | search_suggestion_blocklist | TABLE/VIEW | INSERT |
| anon | search_suggestion_blocklist | TABLE/VIEW | REFERENCES |
| anon | search_suggestion_blocklist | TABLE/VIEW | SELECT |
| anon | search_suggestion_blocklist | TABLE/VIEW | TRIGGER |
| anon | search_suggestion_blocklist | TABLE/VIEW | TRUNCATE |
| anon | search_suggestion_blocklist | TABLE/VIEW | UPDATE |
| anon | search_synonym_groups | TABLE/VIEW | DELETE |
| anon | search_synonym_groups | TABLE/VIEW | INSERT |
| anon | search_synonym_groups | TABLE/VIEW | REFERENCES |
| anon | search_synonym_groups | TABLE/VIEW | SELECT |
| anon | search_synonym_groups | TABLE/VIEW | TRIGGER |
| anon | search_synonym_groups | TABLE/VIEW | TRUNCATE |
| anon | search_synonym_groups | TABLE/VIEW | UPDATE |
| anon | seller_coupon_redemptions | TABLE/VIEW | SELECT |
| anon | seller_coupons | TABLE/VIEW | SELECT |
| anon | seller_customers | TABLE/VIEW | SELECT |
| anon | seller_health_snapshots | TABLE/VIEW | SELECT |
| anon | seller_message_templates | TABLE/VIEW | SELECT |
| anon | seller_password_change_requests | TABLE/VIEW | SELECT |
| anon | seller_penalties | TABLE/VIEW | SELECT |
| anon | seller_product_request_quotes | TABLE/VIEW | SELECT |
| anon | seller_product_request_settings | TABLE/VIEW | SELECT |
| anon | seller_store_settings_edits | TABLE/VIEW | SELECT |
| anon | seller_support_messages | TABLE/VIEW | DELETE |
| anon | seller_support_messages | TABLE/VIEW | INSERT |
| anon | seller_support_messages | TABLE/VIEW | REFERENCES |
| anon | seller_support_messages | TABLE/VIEW | SELECT |
| anon | seller_support_messages | TABLE/VIEW | TRIGGER |
| anon | seller_support_messages | TABLE/VIEW | TRUNCATE |
| anon | seller_support_messages | TABLE/VIEW | UPDATE |
| anon | site_visitor_sessions | TABLE/VIEW | SELECT |
| anon | tax_rates | TABLE/VIEW | DELETE |
| anon | tax_rates | TABLE/VIEW | INSERT |
| anon | tax_rates | TABLE/VIEW | REFERENCES |
| anon | tax_rates | TABLE/VIEW | SELECT |
| anon | tax_rates | TABLE/VIEW | TRIGGER |
| anon | tax_rates | TABLE/VIEW | TRUNCATE |
| anon | tax_rates | TABLE/VIEW | UPDATE |
| anon | tracking_verifications | TABLE/VIEW | SELECT |
| anon | us_states | TABLE/VIEW | DELETE |
| anon | us_states | TABLE/VIEW | INSERT |
| anon | us_states | TABLE/VIEW | REFERENCES |
| anon | us_states | TABLE/VIEW | SELECT |
| anon | us_states | TABLE/VIEW | TRIGGER |
| anon | us_states | TABLE/VIEW | TRUNCATE |
| anon | us_states | TABLE/VIEW | UPDATE |
| authenticated | [long value redacted] | FUNCTION | EXECUTE |
| authenticated | get_product_sold_history | FUNCTION | EXECUTE |
| authenticated | gin_extract_query_trgm | FUNCTION | EXECUTE |
| authenticated | gin_extract_value_trgm | FUNCTION | EXECUTE |
| authenticated | gin_trgm_consistent | FUNCTION | EXECUTE |
| authenticated | gin_trgm_triconsistent | FUNCTION | EXECUTE |
| authenticated | gtrgm_compress | FUNCTION | EXECUTE |
| authenticated | gtrgm_consistent | FUNCTION | EXECUTE |
| authenticated | gtrgm_decompress | FUNCTION | EXECUTE |
| authenticated | gtrgm_distance | FUNCTION | EXECUTE |
| authenticated | gtrgm_in | FUNCTION | EXECUTE |
| authenticated | gtrgm_options | FUNCTION | EXECUTE |
| authenticated | gtrgm_out | FUNCTION | EXECUTE |
| authenticated | gtrgm_penalty | FUNCTION | EXECUTE |
| authenticated | gtrgm_picksplit | FUNCTION | EXECUTE |
| authenticated | gtrgm_same | FUNCTION | EXECUTE |
| authenticated | gtrgm_union | FUNCTION | EXECUTE |
| authenticated | increment_product_click_count | FUNCTION | EXECUTE |
| authenticated | is_platform_admin | FUNCTION | EXECUTE |
| authenticated | next_buyer_product_request_code | FUNCTION | EXECUTE |
| authenticated | products_build_search_tsv | FUNCTION | EXECUTE |
| authenticated | products_search_tsv_trigger | FUNCTION | EXECUTE |
| authenticated | [long value redacted] | FUNCTION | EXECUTE |
| authenticated | refresh_product_search_vocab | FUNCTION | EXECUTE |
| authenticated | search_all_words_in_text | FUNCTION | EXECUTE |
| authenticated | search_apparel_canonical | FUNCTION | EXECUTE |
| authenticated | search_build_and_prefix_tsquery | FUNCTION | EXECUTE |
| authenticated | search_compact | FUNCTION | EXECUTE |
| authenticated | search_correct_word | FUNCTION | EXECUTE |
| authenticated | search_correct_words | FUNCTION | EXECUTE |
| authenticated | search_expand_word | FUNCTION | EXECUTE |
| authenticated | search_fold_text | FUNCTION | EXECUTE |
| authenticated | search_keyword_suggest | FUNCTION | EXECUTE |
| authenticated | search_normalize_words | FUNCTION | EXECUTE |
| authenticated | search_phrase_in_title | FUNCTION | EXECUTE |
| authenticated | search_products_ranked | FUNCTION | EXECUTE |
| authenticated | search_suggest_canon_key | FUNCTION | EXECUTE |
| authenticated | search_title_word_hits | FUNCTION | EXECUTE |
| authenticated | search_vocab_is_stopword | FUNCTION | EXECUTE |
| authenticated | search_word_trgm_score | FUNCTION | EXECUTE |
| authenticated | set_limit | FUNCTION | EXECUTE |
| authenticated | show_limit | FUNCTION | EXECUTE |
| authenticated | show_trgm | FUNCTION | EXECUTE |
| authenticated | similarity | FUNCTION | EXECUTE |
| authenticated | similarity_dist | FUNCTION | EXECUTE |
| authenticated | similarity_op | FUNCTION | EXECUTE |
| authenticated | strict_word_similarity | FUNCTION | EXECUTE |
| authenticated | [long value redacted] | FUNCTION | EXECUTE |
| authenticated | [long value redacted] | FUNCTION | EXECUTE |
| authenticated | strict_word_similarity_dist_op | FUNCTION | EXECUTE |
| authenticated | strict_word_similarity_op | FUNCTION | EXECUTE |
| authenticated | update_blog_posts_updated_at | FUNCTION | EXECUTE |
| authenticated | word_similarity | FUNCTION | EXECUTE |
| authenticated | word_similarity_commutator_op | FUNCTION | EXECUTE |
| authenticated | [long value redacted] | FUNCTION | EXECUTE |
| authenticated | word_similarity_dist_op | FUNCTION | EXECUTE |
| authenticated | word_similarity_op | FUNCTION | EXECUTE |
| authenticated | accepted_offers | TABLE/VIEW | SELECT |
| authenticated | agreement_acceptances | TABLE/VIEW | SELECT |
| authenticated | agreement_templates | TABLE/VIEW | SELECT |
| authenticated | agreement_versions | TABLE/VIEW | SELECT |
| authenticated | blog_posts | TABLE/VIEW | SELECT |
| authenticated | brand_approval_requests | TABLE/VIEW | SELECT |
| authenticated | buyer_cart_items | TABLE/VIEW | SELECT |
| authenticated | buyer_deal_requests | TABLE/VIEW | SELECT |
| authenticated | buyer_engagement_items | TABLE/VIEW | SELECT |
| authenticated | [long value redacted] | TABLE/VIEW | SELECT |
| authenticated | buyer_product_requests | TABLE/VIEW | SELECT |
| authenticated | buyer_stats | TABLE/VIEW | SELECT |
| authenticated | buyer_support_messages | TABLE/VIEW | SELECT |
| authenticated | buyer_tier_history | TABLE/VIEW | SELECT |
| authenticated | buyer_wishlist_items | TABLE/VIEW | SELECT |
| authenticated | buyers | TABLE/VIEW | SELECT |
| authenticated | cancellation_messages | TABLE/VIEW | DELETE |
| authenticated | cancellation_messages | TABLE/VIEW | INSERT |
| authenticated | cancellation_messages | TABLE/VIEW | REFERENCES |
| authenticated | cancellation_messages | TABLE/VIEW | SELECT |
| authenticated | cancellation_messages | TABLE/VIEW | TRIGGER |
| authenticated | cancellation_messages | TABLE/VIEW | TRUNCATE |
| authenticated | cancellation_messages | TABLE/VIEW | UPDATE |
| authenticated | chat_messages | TABLE/VIEW | DELETE |
| authenticated | chat_messages | TABLE/VIEW | INSERT |
| authenticated | chat_messages | TABLE/VIEW | REFERENCES |
| authenticated | chat_messages | TABLE/VIEW | SELECT |
| authenticated | chat_messages | TABLE/VIEW | TRIGGER |
| authenticated | chat_messages | TABLE/VIEW | TRUNCATE |
| authenticated | chat_messages | TABLE/VIEW | UPDATE |
| authenticated | chat_room | TABLE/VIEW | DELETE |
| authenticated | chat_room | TABLE/VIEW | INSERT |
| authenticated | chat_room | TABLE/VIEW | REFERENCES |
| authenticated | chat_room | TABLE/VIEW | SELECT |
| authenticated | chat_room | TABLE/VIEW | TRIGGER |
| authenticated | chat_room | TABLE/VIEW | TRUNCATE |
| authenticated | chat_room | TABLE/VIEW | UPDATE |
| authenticated | commission_settings | TABLE/VIEW | DELETE |
| authenticated | commission_settings | TABLE/VIEW | INSERT |
| authenticated | commission_settings | TABLE/VIEW | REFERENCES |
| authenticated | commission_settings | TABLE/VIEW | SELECT |
| authenticated | commission_settings | TABLE/VIEW | TRIGGER |
| authenticated | commission_settings | TABLE/VIEW | TRUNCATE |
| authenticated | commission_settings | TABLE/VIEW | UPDATE |
| authenticated | complaint_admin_replies | TABLE/VIEW | SELECT |
| authenticated | complaints | TABLE/VIEW | SELECT |
| authenticated | countries | TABLE/VIEW | DELETE |
| authenticated | countries | TABLE/VIEW | INSERT |
| authenticated | countries | TABLE/VIEW | REFERENCES |
| authenticated | countries | TABLE/VIEW | SELECT |
| authenticated | countries | TABLE/VIEW | TRIGGER |
| authenticated | countries | TABLE/VIEW | TRUNCATE |
| authenticated | countries | TABLE/VIEW | UPDATE |
| authenticated | country_settings | TABLE/VIEW | DELETE |
| authenticated | country_settings | TABLE/VIEW | INSERT |
| authenticated | country_settings | TABLE/VIEW | REFERENCES |
| authenticated | country_settings | TABLE/VIEW | SELECT |
| authenticated | country_settings | TABLE/VIEW | TRIGGER |
| authenticated | country_settings | TABLE/VIEW | TRUNCATE |
| authenticated | country_settings | TABLE/VIEW | UPDATE |
| authenticated | currency_rates | TABLE/VIEW | DELETE |
| authenticated | currency_rates | TABLE/VIEW | INSERT |
| authenticated | currency_rates | TABLE/VIEW | REFERENCES |
| authenticated | currency_rates | TABLE/VIEW | SELECT |
| authenticated | currency_rates | TABLE/VIEW | TRIGGER |
| authenticated | currency_rates | TABLE/VIEW | TRUNCATE |
| authenticated | currency_rates | TABLE/VIEW | UPDATE |
| authenticated | deal_items | TABLE/VIEW | SELECT |
| authenticated | deal_offers | TABLE/VIEW | SELECT |
| authenticated | deal_share_items | TABLE/VIEW | SELECT |
| authenticated | deal_share_wallet_transactions | TABLE/VIEW | SELECT |
| authenticated | deal_shares | TABLE/VIEW | SELECT |
| authenticated | dispute_activity_log | TABLE/VIEW | SELECT |
| authenticated | dispute_messages | TABLE/VIEW | SELECT |
| authenticated | disputes | TABLE/VIEW | SELECT |
| authenticated | email_logs | TABLE/VIEW | SELECT |
| authenticated | email_templates | TABLE/VIEW | SELECT |
| authenticated | home_hero_banners | TABLE/VIEW | DELETE |
| authenticated | home_hero_banners | TABLE/VIEW | INSERT |
| authenticated | home_hero_banners | TABLE/VIEW | REFERENCES |
| authenticated | home_hero_banners | TABLE/VIEW | SELECT |
| authenticated | home_hero_banners | TABLE/VIEW | TRIGGER |
| authenticated | home_hero_banners | TABLE/VIEW | TRUNCATE |
| authenticated | home_hero_banners | TABLE/VIEW | UPDATE |
| authenticated | notifications | TABLE/VIEW | SELECT |
| authenticated | offer_history | TABLE/VIEW | SELECT |
| authenticated | offers | TABLE/VIEW | SELECT |
| authenticated | order_email_log | TABLE/VIEW | DELETE |
| authenticated | order_email_log | TABLE/VIEW | INSERT |
| authenticated | order_email_log | TABLE/VIEW | REFERENCES |
| authenticated | order_email_log | TABLE/VIEW | SELECT |
| authenticated | order_email_log | TABLE/VIEW | TRIGGER |
| authenticated | order_email_log | TABLE/VIEW | TRUNCATE |
| authenticated | order_email_log | TABLE/VIEW | UPDATE |
| authenticated | order_items | TABLE/VIEW | SELECT |
| authenticated | order_status_history | TABLE/VIEW | SELECT |
| authenticated | orders | TABLE/VIEW | SELECT |
| authenticated | paid_promotions | TABLE/VIEW | SELECT |
| authenticated | platform_settings | TABLE/VIEW | DELETE |
| authenticated | platform_settings | TABLE/VIEW | INSERT |
| authenticated | platform_settings | TABLE/VIEW | REFERENCES |
| authenticated | platform_settings | TABLE/VIEW | SELECT |
| authenticated | platform_settings | TABLE/VIEW | TRIGGER |
| authenticated | platform_settings | TABLE/VIEW | TRUNCATE |
| authenticated | platform_settings | TABLE/VIEW | UPDATE |
| authenticated | products | TABLE/VIEW | SELECT |
| authenticated | profiles | TABLE/VIEW | SELECT |
| authenticated | return_requests | TABLE/VIEW | SELECT |
| authenticated | reviews | TABLE/VIEW | SELECT |
| authenticated | search_logs | TABLE/VIEW | SELECT |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | DELETE |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | INSERT |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | REFERENCES |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | SELECT |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | TRIGGER |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | TRUNCATE |
| authenticated | search_suggestion_blocklist | TABLE/VIEW | UPDATE |
| authenticated | search_synonym_groups | TABLE/VIEW | DELETE |
| authenticated | search_synonym_groups | TABLE/VIEW | INSERT |
| authenticated | search_synonym_groups | TABLE/VIEW | REFERENCES |
| authenticated | search_synonym_groups | TABLE/VIEW | SELECT |
| authenticated | search_synonym_groups | TABLE/VIEW | TRIGGER |
| authenticated | search_synonym_groups | TABLE/VIEW | TRUNCATE |
| authenticated | search_synonym_groups | TABLE/VIEW | UPDATE |
| authenticated | seller_coupon_redemptions | TABLE/VIEW | SELECT |
| authenticated | seller_coupons | TABLE/VIEW | SELECT |
| authenticated | seller_customers | TABLE/VIEW | SELECT |
| authenticated | seller_health_snapshots | TABLE/VIEW | SELECT |
| authenticated | seller_message_templates | TABLE/VIEW | SELECT |
| authenticated | seller_password_change_requests | TABLE/VIEW | SELECT |
| authenticated | seller_penalties | TABLE/VIEW | SELECT |
| authenticated | seller_product_request_quotes | TABLE/VIEW | SELECT |
| authenticated | seller_product_request_settings | TABLE/VIEW | SELECT |
| authenticated | seller_store_settings_edits | TABLE/VIEW | SELECT |
| authenticated | seller_support_messages | TABLE/VIEW | DELETE |
| authenticated | seller_support_messages | TABLE/VIEW | INSERT |
| authenticated | seller_support_messages | TABLE/VIEW | REFERENCES |
| authenticated | seller_support_messages | TABLE/VIEW | SELECT |
| authenticated | seller_support_messages | TABLE/VIEW | TRIGGER |
| authenticated | seller_support_messages | TABLE/VIEW | TRUNCATE |
| authenticated | seller_support_messages | TABLE/VIEW | UPDATE |
| authenticated | sellers | TABLE/VIEW | SELECT |
| authenticated | site_visitor_sessions | TABLE/VIEW | SELECT |
| authenticated | tax_rates | TABLE/VIEW | DELETE |
| authenticated | tax_rates | TABLE/VIEW | INSERT |
| authenticated | tax_rates | TABLE/VIEW | REFERENCES |
| authenticated | tax_rates | TABLE/VIEW | SELECT |
| authenticated | tax_rates | TABLE/VIEW | TRIGGER |
| authenticated | tax_rates | TABLE/VIEW | TRUNCATE |
| authenticated | tax_rates | TABLE/VIEW | UPDATE |
| authenticated | tracking_verifications | TABLE/VIEW | SELECT |
| authenticated | us_states | TABLE/VIEW | DELETE |
| authenticated | us_states | TABLE/VIEW | INSERT |
| authenticated | us_states | TABLE/VIEW | REFERENCES |
| authenticated | us_states | TABLE/VIEW | SELECT |
| authenticated | us_states | TABLE/VIEW | TRIGGER |
| authenticated | us_states | TABLE/VIEW | TRUNCATE |
| authenticated | us_states | TABLE/VIEW | UPDATE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | get_product_sold_history | FUNCTION | EXECUTE |
| service_role | gin_extract_query_trgm | FUNCTION | EXECUTE |
| service_role | gin_extract_value_trgm | FUNCTION | EXECUTE |
| service_role | gin_trgm_consistent | FUNCTION | EXECUTE |
| service_role | gin_trgm_triconsistent | FUNCTION | EXECUTE |
| service_role | gtrgm_compress | FUNCTION | EXECUTE |
| service_role | gtrgm_consistent | FUNCTION | EXECUTE |
| service_role | gtrgm_decompress | FUNCTION | EXECUTE |
| service_role | gtrgm_distance | FUNCTION | EXECUTE |
| service_role | gtrgm_in | FUNCTION | EXECUTE |
| service_role | gtrgm_options | FUNCTION | EXECUTE |
| service_role | gtrgm_out | FUNCTION | EXECUTE |
| service_role | gtrgm_penalty | FUNCTION | EXECUTE |
| service_role | gtrgm_picksplit | FUNCTION | EXECUTE |
| service_role | gtrgm_same | FUNCTION | EXECUTE |
| service_role | gtrgm_union | FUNCTION | EXECUTE |
| service_role | increment_product_click_count | FUNCTION | EXECUTE |
| service_role | is_platform_admin | FUNCTION | EXECUTE |
| service_role | next_buyer_product_request_code | FUNCTION | EXECUTE |
| service_role | products_build_search_tsv | FUNCTION | EXECUTE |
| service_role | products_search_tsv_trigger | FUNCTION | EXECUTE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | refresh_product_search_vocab | FUNCTION | EXECUTE |
| service_role | search_all_words_in_text | FUNCTION | EXECUTE |
| service_role | search_apparel_canonical | FUNCTION | EXECUTE |
| service_role | search_build_and_prefix_tsquery | FUNCTION | EXECUTE |
| service_role | search_compact | FUNCTION | EXECUTE |
| service_role | search_correct_word | FUNCTION | EXECUTE |
| service_role | search_correct_words | FUNCTION | EXECUTE |
| service_role | search_expand_word | FUNCTION | EXECUTE |
| service_role | search_fold_text | FUNCTION | EXECUTE |
| service_role | search_keyword_suggest | FUNCTION | EXECUTE |
| service_role | search_normalize_words | FUNCTION | EXECUTE |
| service_role | search_phrase_in_title | FUNCTION | EXECUTE |
| service_role | search_products_ranked | FUNCTION | EXECUTE |
| service_role | search_suggest_canon_key | FUNCTION | EXECUTE |
| service_role | search_title_word_hits | FUNCTION | EXECUTE |
| service_role | search_vocab_is_stopword | FUNCTION | EXECUTE |
| service_role | search_word_trgm_score | FUNCTION | EXECUTE |
| service_role | set_limit | FUNCTION | EXECUTE |
| service_role | show_limit | FUNCTION | EXECUTE |
| service_role | show_trgm | FUNCTION | EXECUTE |
| service_role | similarity | FUNCTION | EXECUTE |
| service_role | similarity_dist | FUNCTION | EXECUTE |
| service_role | similarity_op | FUNCTION | EXECUTE |
| service_role | strict_word_similarity | FUNCTION | EXECUTE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | strict_word_similarity_dist_op | FUNCTION | EXECUTE |
| service_role | strict_word_similarity_op | FUNCTION | EXECUTE |
| service_role | update_blog_posts_updated_at | FUNCTION | EXECUTE |
| service_role | word_similarity | FUNCTION | EXECUTE |
| service_role | word_similarity_commutator_op | FUNCTION | EXECUTE |
| service_role | [long value redacted] | FUNCTION | EXECUTE |
| service_role | word_similarity_dist_op | FUNCTION | EXECUTE |
| service_role | word_similarity_op | FUNCTION | EXECUTE |
| service_role | accepted_offers | TABLE/VIEW | DELETE |
| service_role | accepted_offers | TABLE/VIEW | INSERT |
| service_role | accepted_offers | TABLE/VIEW | REFERENCES |
| service_role | accepted_offers | TABLE/VIEW | SELECT |
| service_role | accepted_offers | TABLE/VIEW | TRIGGER |
| service_role | accepted_offers | TABLE/VIEW | TRUNCATE |
| service_role | accepted_offers | TABLE/VIEW | UPDATE |
| service_role | admin_audit_logs | TABLE/VIEW | DELETE |
| service_role | admin_audit_logs | TABLE/VIEW | INSERT |
| service_role | admin_audit_logs | TABLE/VIEW | REFERENCES |
| service_role | admin_audit_logs | TABLE/VIEW | SELECT |
| service_role | admin_audit_logs | TABLE/VIEW | TRIGGER |
| service_role | admin_audit_logs | TABLE/VIEW | TRUNCATE |
| service_role | admin_audit_logs | TABLE/VIEW | UPDATE |
| service_role | admins | TABLE/VIEW | DELETE |
| service_role | admins | TABLE/VIEW | INSERT |
| service_role | admins | TABLE/VIEW | REFERENCES |
| service_role | admins | TABLE/VIEW | SELECT |
| service_role | admins | TABLE/VIEW | TRIGGER |
| service_role | admins | TABLE/VIEW | TRUNCATE |
| service_role | admins | TABLE/VIEW | UPDATE |
| service_role | agreement_acceptances | TABLE/VIEW | DELETE |
| service_role | agreement_acceptances | TABLE/VIEW | INSERT |
| service_role | agreement_acceptances | TABLE/VIEW | REFERENCES |
| service_role | agreement_acceptances | TABLE/VIEW | SELECT |
| service_role | agreement_acceptances | TABLE/VIEW | TRIGGER |
| service_role | agreement_acceptances | TABLE/VIEW | TRUNCATE |
| service_role | agreement_acceptances | TABLE/VIEW | UPDATE |
| service_role | agreement_templates | TABLE/VIEW | DELETE |
| service_role | agreement_templates | TABLE/VIEW | INSERT |
| service_role | agreement_templates | TABLE/VIEW | REFERENCES |
| service_role | agreement_templates | TABLE/VIEW | SELECT |
| service_role | agreement_templates | TABLE/VIEW | TRIGGER |
| service_role | agreement_templates | TABLE/VIEW | TRUNCATE |
| service_role | agreement_templates | TABLE/VIEW | UPDATE |
| service_role | agreement_versions | TABLE/VIEW | DELETE |
| service_role | agreement_versions | TABLE/VIEW | INSERT |
| service_role | agreement_versions | TABLE/VIEW | REFERENCES |
| service_role | agreement_versions | TABLE/VIEW | SELECT |
| service_role | agreement_versions | TABLE/VIEW | TRIGGER |
| service_role | agreement_versions | TABLE/VIEW | TRUNCATE |
| service_role | agreement_versions | TABLE/VIEW | UPDATE |
| service_role | blog_posts | TABLE/VIEW | DELETE |
| service_role | blog_posts | TABLE/VIEW | INSERT |
| service_role | blog_posts | TABLE/VIEW | REFERENCES |
| service_role | blog_posts | TABLE/VIEW | SELECT |
| service_role | blog_posts | TABLE/VIEW | TRIGGER |
| service_role | blog_posts | TABLE/VIEW | TRUNCATE |
| service_role | blog_posts | TABLE/VIEW | UPDATE |
| service_role | brand_approval_requests | TABLE/VIEW | DELETE |
| service_role | brand_approval_requests | TABLE/VIEW | INSERT |
| service_role | brand_approval_requests | TABLE/VIEW | REFERENCES |
| service_role | brand_approval_requests | TABLE/VIEW | SELECT |
| service_role | brand_approval_requests | TABLE/VIEW | TRIGGER |
| service_role | brand_approval_requests | TABLE/VIEW | TRUNCATE |
| service_role | brand_approval_requests | TABLE/VIEW | UPDATE |
| service_role | buyer_addresses | TABLE/VIEW | DELETE |
| service_role | buyer_addresses | TABLE/VIEW | INSERT |
| service_role | buyer_addresses | TABLE/VIEW | REFERENCES |
| service_role | buyer_addresses | TABLE/VIEW | SELECT |
| service_role | buyer_addresses | TABLE/VIEW | TRIGGER |
| service_role | buyer_addresses | TABLE/VIEW | TRUNCATE |
| service_role | buyer_addresses | TABLE/VIEW | UPDATE |
| service_role | buyer_cart_items | TABLE/VIEW | DELETE |
| service_role | buyer_cart_items | TABLE/VIEW | INSERT |
| service_role | buyer_cart_items | TABLE/VIEW | REFERENCES |
| service_role | buyer_cart_items | TABLE/VIEW | SELECT |
| service_role | buyer_cart_items | TABLE/VIEW | TRIGGER |
| service_role | buyer_cart_items | TABLE/VIEW | TRUNCATE |
| service_role | buyer_cart_items | TABLE/VIEW | UPDATE |
| service_role | buyer_deal_requests | TABLE/VIEW | DELETE |
| service_role | buyer_deal_requests | TABLE/VIEW | INSERT |
| service_role | buyer_deal_requests | TABLE/VIEW | REFERENCES |
| service_role | buyer_deal_requests | TABLE/VIEW | SELECT |
| service_role | buyer_deal_requests | TABLE/VIEW | TRIGGER |
| service_role | buyer_deal_requests | TABLE/VIEW | TRUNCATE |
| service_role | buyer_deal_requests | TABLE/VIEW | UPDATE |
| service_role | buyer_engagement_items | TABLE/VIEW | DELETE |
| service_role | buyer_engagement_items | TABLE/VIEW | INSERT |
| service_role | buyer_engagement_items | TABLE/VIEW | REFERENCES |
| service_role | buyer_engagement_items | TABLE/VIEW | SELECT |
| service_role | buyer_engagement_items | TABLE/VIEW | TRIGGER |
| service_role | buyer_engagement_items | TABLE/VIEW | TRUNCATE |
| service_role | buyer_engagement_items | TABLE/VIEW | UPDATE |
| service_role | [long value redacted] | TABLE/VIEW | DELETE |
| service_role | [long value redacted] | TABLE/VIEW | INSERT |
| service_role | [long value redacted] | TABLE/VIEW | REFERENCES |
| service_role | [long value redacted] | TABLE/VIEW | SELECT |
| service_role | [long value redacted] | TABLE/VIEW | TRIGGER |
| service_role | [long value redacted] | TABLE/VIEW | TRUNCATE |
| service_role | [long value redacted] | TABLE/VIEW | UPDATE |
| service_role | buyer_product_requests | TABLE/VIEW | DELETE |
| service_role | buyer_product_requests | TABLE/VIEW | INSERT |
| service_role | buyer_product_requests | TABLE/VIEW | REFERENCES |
| service_role | buyer_product_requests | TABLE/VIEW | SELECT |
| service_role | buyer_product_requests | TABLE/VIEW | TRIGGER |
| service_role | buyer_product_requests | TABLE/VIEW | TRUNCATE |
| service_role | buyer_product_requests | TABLE/VIEW | UPDATE |
| service_role | buyer_stats | TABLE/VIEW | DELETE |
| service_role | buyer_stats | TABLE/VIEW | INSERT |
| service_role | buyer_stats | TABLE/VIEW | REFERENCES |
| service_role | buyer_stats | TABLE/VIEW | SELECT |
| service_role | buyer_stats | TABLE/VIEW | TRIGGER |
| service_role | buyer_stats | TABLE/VIEW | TRUNCATE |
| service_role | buyer_stats | TABLE/VIEW | UPDATE |
| service_role | buyer_support_messages | TABLE/VIEW | DELETE |
| service_role | buyer_support_messages | TABLE/VIEW | INSERT |
| service_role | buyer_support_messages | TABLE/VIEW | REFERENCES |
| service_role | buyer_support_messages | TABLE/VIEW | SELECT |
| service_role | buyer_support_messages | TABLE/VIEW | TRIGGER |
| service_role | buyer_support_messages | TABLE/VIEW | TRUNCATE |
| service_role | buyer_support_messages | TABLE/VIEW | UPDATE |
| service_role | buyer_tier_history | TABLE/VIEW | DELETE |
| service_role | buyer_tier_history | TABLE/VIEW | INSERT |
| service_role | buyer_tier_history | TABLE/VIEW | REFERENCES |
| service_role | buyer_tier_history | TABLE/VIEW | SELECT |
| service_role | buyer_tier_history | TABLE/VIEW | TRIGGER |
| service_role | buyer_tier_history | TABLE/VIEW | TRUNCATE |
| service_role | buyer_tier_history | TABLE/VIEW | UPDATE |
| service_role | buyer_wallet_transactions | TABLE/VIEW | DELETE |
| service_role | buyer_wallet_transactions | TABLE/VIEW | INSERT |
| service_role | buyer_wallet_transactions | TABLE/VIEW | REFERENCES |
| service_role | buyer_wallet_transactions | TABLE/VIEW | SELECT |
| service_role | buyer_wallet_transactions | TABLE/VIEW | TRIGGER |
| service_role | buyer_wallet_transactions | TABLE/VIEW | TRUNCATE |
| service_role | buyer_wallet_transactions | TABLE/VIEW | UPDATE |
| service_role | buyer_wallets | TABLE/VIEW | DELETE |
| service_role | buyer_wallets | TABLE/VIEW | INSERT |
| service_role | buyer_wallets | TABLE/VIEW | REFERENCES |
| service_role | buyer_wallets | TABLE/VIEW | SELECT |
| service_role | buyer_wallets | TABLE/VIEW | TRIGGER |
| service_role | buyer_wallets | TABLE/VIEW | TRUNCATE |
| service_role | buyer_wallets | TABLE/VIEW | UPDATE |
| service_role | buyer_wishlist_items | TABLE/VIEW | DELETE |
| service_role | buyer_wishlist_items | TABLE/VIEW | INSERT |
| service_role | buyer_wishlist_items | TABLE/VIEW | REFERENCES |
| service_role | buyer_wishlist_items | TABLE/VIEW | SELECT |
| service_role | buyer_wishlist_items | TABLE/VIEW | TRIGGER |
| service_role | buyer_wishlist_items | TABLE/VIEW | TRUNCATE |
| service_role | buyer_wishlist_items | TABLE/VIEW | UPDATE |
| service_role | buyers | TABLE/VIEW | DELETE |
| service_role | buyers | TABLE/VIEW | INSERT |
| service_role | buyers | TABLE/VIEW | REFERENCES |
| service_role | buyers | TABLE/VIEW | SELECT |
| service_role | buyers | TABLE/VIEW | TRIGGER |
| service_role | buyers | TABLE/VIEW | TRUNCATE |
| service_role | buyers | TABLE/VIEW | UPDATE |
| service_role | cancellation_messages | TABLE/VIEW | DELETE |
| service_role | cancellation_messages | TABLE/VIEW | INSERT |
| service_role | cancellation_messages | TABLE/VIEW | REFERENCES |
| service_role | cancellation_messages | TABLE/VIEW | SELECT |
| service_role | cancellation_messages | TABLE/VIEW | TRIGGER |
| service_role | cancellation_messages | TABLE/VIEW | TRUNCATE |
| service_role | cancellation_messages | TABLE/VIEW | UPDATE |
| service_role | chat_messages | TABLE/VIEW | DELETE |
| service_role | chat_messages | TABLE/VIEW | INSERT |
| service_role | chat_messages | TABLE/VIEW | REFERENCES |
| service_role | chat_messages | TABLE/VIEW | SELECT |
| service_role | chat_messages | TABLE/VIEW | TRIGGER |
| service_role | chat_messages | TABLE/VIEW | TRUNCATE |
| service_role | chat_messages | TABLE/VIEW | UPDATE |
| service_role | chat_room | TABLE/VIEW | DELETE |
| service_role | chat_room | TABLE/VIEW | INSERT |
| service_role | chat_room | TABLE/VIEW | REFERENCES |
| service_role | chat_room | TABLE/VIEW | SELECT |
| service_role | chat_room | TABLE/VIEW | TRIGGER |
| service_role | chat_room | TABLE/VIEW | TRUNCATE |
| service_role | chat_room | TABLE/VIEW | UPDATE |
| service_role | commission_settings | TABLE/VIEW | DELETE |
| service_role | commission_settings | TABLE/VIEW | INSERT |
| service_role | commission_settings | TABLE/VIEW | REFERENCES |
| service_role | commission_settings | TABLE/VIEW | SELECT |
| service_role | commission_settings | TABLE/VIEW | TRIGGER |
| service_role | commission_settings | TABLE/VIEW | TRUNCATE |
| service_role | commission_settings | TABLE/VIEW | UPDATE |
| service_role | complaint_admin_replies | TABLE/VIEW | DELETE |
| service_role | complaint_admin_replies | TABLE/VIEW | INSERT |
| service_role | complaint_admin_replies | TABLE/VIEW | REFERENCES |
| service_role | complaint_admin_replies | TABLE/VIEW | SELECT |
| service_role | complaint_admin_replies | TABLE/VIEW | TRIGGER |
| service_role | complaint_admin_replies | TABLE/VIEW | TRUNCATE |
| service_role | complaint_admin_replies | TABLE/VIEW | UPDATE |
| service_role | complaints | TABLE/VIEW | DELETE |
| service_role | complaints | TABLE/VIEW | INSERT |
| service_role | complaints | TABLE/VIEW | REFERENCES |
| service_role | complaints | TABLE/VIEW | SELECT |
| service_role | complaints | TABLE/VIEW | TRIGGER |
| service_role | complaints | TABLE/VIEW | TRUNCATE |
| service_role | complaints | TABLE/VIEW | UPDATE |
| service_role | countries | TABLE/VIEW | DELETE |
| service_role | countries | TABLE/VIEW | INSERT |
| service_role | countries | TABLE/VIEW | REFERENCES |
| service_role | countries | TABLE/VIEW | SELECT |
| service_role | countries | TABLE/VIEW | TRIGGER |
| service_role | countries | TABLE/VIEW | TRUNCATE |
| service_role | countries | TABLE/VIEW | UPDATE |
| service_role | country_settings | TABLE/VIEW | DELETE |
| service_role | country_settings | TABLE/VIEW | INSERT |
| service_role | country_settings | TABLE/VIEW | REFERENCES |
| service_role | country_settings | TABLE/VIEW | SELECT |
| service_role | country_settings | TABLE/VIEW | TRIGGER |
| service_role | country_settings | TABLE/VIEW | TRUNCATE |
| service_role | country_settings | TABLE/VIEW | UPDATE |
| service_role | country_tax_ledger | TABLE/VIEW | DELETE |
| service_role | country_tax_ledger | TABLE/VIEW | INSERT |
| service_role | country_tax_ledger | TABLE/VIEW | REFERENCES |
| service_role | country_tax_ledger | TABLE/VIEW | SELECT |
| service_role | country_tax_ledger | TABLE/VIEW | TRIGGER |
| service_role | country_tax_ledger | TABLE/VIEW | TRUNCATE |
| service_role | country_tax_ledger | TABLE/VIEW | UPDATE |
| service_role | currency_rates | TABLE/VIEW | DELETE |
| service_role | currency_rates | TABLE/VIEW | INSERT |
| service_role | currency_rates | TABLE/VIEW | REFERENCES |
| service_role | currency_rates | TABLE/VIEW | SELECT |
| service_role | currency_rates | TABLE/VIEW | TRIGGER |
| service_role | currency_rates | TABLE/VIEW | TRUNCATE |
| service_role | currency_rates | TABLE/VIEW | UPDATE |
| service_role | deal_items | TABLE/VIEW | DELETE |
| service_role | deal_items | TABLE/VIEW | INSERT |
| service_role | deal_items | TABLE/VIEW | REFERENCES |
| service_role | deal_items | TABLE/VIEW | SELECT |
| service_role | deal_items | TABLE/VIEW | TRIGGER |
| service_role | deal_items | TABLE/VIEW | TRUNCATE |
| service_role | deal_items | TABLE/VIEW | UPDATE |
| service_role | deal_offers | TABLE/VIEW | DELETE |
| service_role | deal_offers | TABLE/VIEW | INSERT |
| service_role | deal_offers | TABLE/VIEW | REFERENCES |
| service_role | deal_offers | TABLE/VIEW | SELECT |
| service_role | deal_offers | TABLE/VIEW | TRIGGER |
| service_role | deal_offers | TABLE/VIEW | TRUNCATE |
| service_role | deal_offers | TABLE/VIEW | UPDATE |
| service_role | deal_share_items | TABLE/VIEW | DELETE |
| service_role | deal_share_items | TABLE/VIEW | INSERT |
| service_role | deal_share_items | TABLE/VIEW | REFERENCES |
| service_role | deal_share_items | TABLE/VIEW | SELECT |
| service_role | deal_share_items | TABLE/VIEW | TRIGGER |
| service_role | deal_share_items | TABLE/VIEW | TRUNCATE |
| service_role | deal_share_items | TABLE/VIEW | UPDATE |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | DELETE |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | INSERT |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | REFERENCES |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | SELECT |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | TRIGGER |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | TRUNCATE |
| service_role | deal_share_wallet_transactions | TABLE/VIEW | UPDATE |
| service_role | deal_shares | TABLE/VIEW | DELETE |
| service_role | deal_shares | TABLE/VIEW | INSERT |
| service_role | deal_shares | TABLE/VIEW | REFERENCES |
| service_role | deal_shares | TABLE/VIEW | SELECT |
| service_role | deal_shares | TABLE/VIEW | TRIGGER |
| service_role | deal_shares | TABLE/VIEW | TRUNCATE |
| service_role | deal_shares | TABLE/VIEW | UPDATE |
| service_role | dispute_activity_log | TABLE/VIEW | DELETE |
| service_role | dispute_activity_log | TABLE/VIEW | INSERT |
| service_role | dispute_activity_log | TABLE/VIEW | REFERENCES |
| service_role | dispute_activity_log | TABLE/VIEW | SELECT |
| service_role | dispute_activity_log | TABLE/VIEW | TRIGGER |
| service_role | dispute_activity_log | TABLE/VIEW | TRUNCATE |
| service_role | dispute_activity_log | TABLE/VIEW | UPDATE |
| service_role | dispute_messages | TABLE/VIEW | DELETE |
| service_role | dispute_messages | TABLE/VIEW | INSERT |
| service_role | dispute_messages | TABLE/VIEW | REFERENCES |
| service_role | dispute_messages | TABLE/VIEW | SELECT |
| service_role | dispute_messages | TABLE/VIEW | TRIGGER |
| service_role | dispute_messages | TABLE/VIEW | TRUNCATE |
| service_role | dispute_messages | TABLE/VIEW | UPDATE |
| service_role | disputes | TABLE/VIEW | DELETE |
| service_role | disputes | TABLE/VIEW | INSERT |
| service_role | disputes | TABLE/VIEW | REFERENCES |
| service_role | disputes | TABLE/VIEW | SELECT |
| service_role | disputes | TABLE/VIEW | TRIGGER |
| service_role | disputes | TABLE/VIEW | TRUNCATE |
| service_role | disputes | TABLE/VIEW | UPDATE |
| service_role | email_logs | TABLE/VIEW | DELETE |
| service_role | email_logs | TABLE/VIEW | INSERT |
| service_role | email_logs | TABLE/VIEW | REFERENCES |
| service_role | email_logs | TABLE/VIEW | SELECT |
| service_role | email_logs | TABLE/VIEW | TRIGGER |
| service_role | email_logs | TABLE/VIEW | TRUNCATE |
| service_role | email_logs | TABLE/VIEW | UPDATE |
| service_role | email_templates | TABLE/VIEW | DELETE |
| service_role | email_templates | TABLE/VIEW | INSERT |
| service_role | email_templates | TABLE/VIEW | REFERENCES |
| service_role | email_templates | TABLE/VIEW | SELECT |
| service_role | email_templates | TABLE/VIEW | TRIGGER |
| service_role | email_templates | TABLE/VIEW | TRUNCATE |
| service_role | email_templates | TABLE/VIEW | UPDATE |
| service_role | home_hero_banners | TABLE/VIEW | DELETE |
| service_role | home_hero_banners | TABLE/VIEW | INSERT |
| service_role | home_hero_banners | TABLE/VIEW | REFERENCES |
| service_role | home_hero_banners | TABLE/VIEW | SELECT |
| service_role | home_hero_banners | TABLE/VIEW | TRIGGER |
| service_role | home_hero_banners | TABLE/VIEW | TRUNCATE |
| service_role | home_hero_banners | TABLE/VIEW | UPDATE |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | DELETE |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | INSERT |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | REFERENCES |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | SELECT |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | TRIGGER |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | TRUNCATE |
| service_role | mcp_oauth_auth_codes | TABLE/VIEW | UPDATE |
| service_role | mcp_oauth_clients | TABLE/VIEW | DELETE |
| service_role | mcp_oauth_clients | TABLE/VIEW | INSERT |
| service_role | mcp_oauth_clients | TABLE/VIEW | REFERENCES |
| service_role | mcp_oauth_clients | TABLE/VIEW | SELECT |
| service_role | mcp_oauth_clients | TABLE/VIEW | TRIGGER |
| service_role | mcp_oauth_clients | TABLE/VIEW | TRUNCATE |
| service_role | mcp_oauth_clients | TABLE/VIEW | UPDATE |
| service_role | mcp_oauth_tokens | TABLE/VIEW | DELETE |
| service_role | mcp_oauth_tokens | TABLE/VIEW | INSERT |
| service_role | mcp_oauth_tokens | TABLE/VIEW | REFERENCES |
| service_role | mcp_oauth_tokens | TABLE/VIEW | SELECT |
| service_role | mcp_oauth_tokens | TABLE/VIEW | TRIGGER |
| service_role | mcp_oauth_tokens | TABLE/VIEW | TRUNCATE |
| service_role | mcp_oauth_tokens | TABLE/VIEW | UPDATE |
| service_role | notifications | TABLE/VIEW | DELETE |
| service_role | notifications | TABLE/VIEW | INSERT |
| service_role | notifications | TABLE/VIEW | REFERENCES |
| service_role | notifications | TABLE/VIEW | SELECT |
| service_role | notifications | TABLE/VIEW | TRIGGER |
| service_role | notifications | TABLE/VIEW | TRUNCATE |
| service_role | notifications | TABLE/VIEW | UPDATE |
| service_role | offer_history | TABLE/VIEW | DELETE |
| service_role | offer_history | TABLE/VIEW | INSERT |
| service_role | offer_history | TABLE/VIEW | REFERENCES |
| service_role | offer_history | TABLE/VIEW | SELECT |
| service_role | offer_history | TABLE/VIEW | TRIGGER |
| service_role | offer_history | TABLE/VIEW | TRUNCATE |
| service_role | offer_history | TABLE/VIEW | UPDATE |
| service_role | offers | TABLE/VIEW | DELETE |
| service_role | offers | TABLE/VIEW | INSERT |
| service_role | offers | TABLE/VIEW | REFERENCES |
| service_role | offers | TABLE/VIEW | SELECT |
| service_role | offers | TABLE/VIEW | TRIGGER |
| service_role | offers | TABLE/VIEW | TRUNCATE |
| service_role | offers | TABLE/VIEW | UPDATE |
| service_role | order_email_log | TABLE/VIEW | DELETE |
| service_role | order_email_log | TABLE/VIEW | INSERT |
| service_role | order_email_log | TABLE/VIEW | REFERENCES |
| service_role | order_email_log | TABLE/VIEW | SELECT |
| service_role | order_email_log | TABLE/VIEW | TRIGGER |
| service_role | order_email_log | TABLE/VIEW | TRUNCATE |
| service_role | order_email_log | TABLE/VIEW | UPDATE |
| service_role | order_items | TABLE/VIEW | DELETE |
| service_role | order_items | TABLE/VIEW | INSERT |
| service_role | order_items | TABLE/VIEW | REFERENCES |
| service_role | order_items | TABLE/VIEW | SELECT |
| service_role | order_items | TABLE/VIEW | TRIGGER |
| service_role | order_items | TABLE/VIEW | TRUNCATE |
| service_role | order_items | TABLE/VIEW | UPDATE |
| service_role | order_status_history | TABLE/VIEW | DELETE |
| service_role | order_status_history | TABLE/VIEW | INSERT |
| service_role | order_status_history | TABLE/VIEW | REFERENCES |
| service_role | order_status_history | TABLE/VIEW | SELECT |
| service_role | order_status_history | TABLE/VIEW | TRIGGER |
| service_role | order_status_history | TABLE/VIEW | TRUNCATE |
| service_role | order_status_history | TABLE/VIEW | UPDATE |
| service_role | orders | TABLE/VIEW | DELETE |
| service_role | orders | TABLE/VIEW | INSERT |
| service_role | orders | TABLE/VIEW | REFERENCES |
| service_role | orders | TABLE/VIEW | SELECT |
| service_role | orders | TABLE/VIEW | TRIGGER |
| service_role | orders | TABLE/VIEW | TRUNCATE |
| service_role | orders | TABLE/VIEW | UPDATE |
| service_role | otp_codes | TABLE/VIEW | DELETE |
| service_role | otp_codes | TABLE/VIEW | INSERT |
| service_role | otp_codes | TABLE/VIEW | REFERENCES |
| service_role | otp_codes | TABLE/VIEW | SELECT |
| service_role | otp_codes | TABLE/VIEW | TRIGGER |
| service_role | otp_codes | TABLE/VIEW | TRUNCATE |
| service_role | otp_codes | TABLE/VIEW | UPDATE |
| service_role | paid_promotions | TABLE/VIEW | DELETE |
| service_role | paid_promotions | TABLE/VIEW | INSERT |
| service_role | paid_promotions | TABLE/VIEW | REFERENCES |
| service_role | paid_promotions | TABLE/VIEW | SELECT |
| service_role | paid_promotions | TABLE/VIEW | TRIGGER |
| service_role | paid_promotions | TABLE/VIEW | TRUNCATE |
| service_role | paid_promotions | TABLE/VIEW | UPDATE |
| service_role | payout_order_items | TABLE/VIEW | DELETE |
| service_role | payout_order_items | TABLE/VIEW | INSERT |
| service_role | payout_order_items | TABLE/VIEW | REFERENCES |
| service_role | payout_order_items | TABLE/VIEW | SELECT |
| service_role | payout_order_items | TABLE/VIEW | TRIGGER |
| service_role | payout_order_items | TABLE/VIEW | TRUNCATE |
| service_role | payout_order_items | TABLE/VIEW | UPDATE |
| service_role | payout_schedule_settings | TABLE/VIEW | DELETE |
| service_role | payout_schedule_settings | TABLE/VIEW | INSERT |
| service_role | payout_schedule_settings | TABLE/VIEW | REFERENCES |
| service_role | payout_schedule_settings | TABLE/VIEW | SELECT |
| service_role | payout_schedule_settings | TABLE/VIEW | TRIGGER |
| service_role | payout_schedule_settings | TABLE/VIEW | TRUNCATE |
| service_role | payout_schedule_settings | TABLE/VIEW | UPDATE |
| service_role | platform_settings | TABLE/VIEW | DELETE |
| service_role | platform_settings | TABLE/VIEW | INSERT |
| service_role | platform_settings | TABLE/VIEW | REFERENCES |
| service_role | platform_settings | TABLE/VIEW | SELECT |
| service_role | platform_settings | TABLE/VIEW | TRIGGER |
| service_role | platform_settings | TABLE/VIEW | TRUNCATE |
| service_role | platform_settings | TABLE/VIEW | UPDATE |
| service_role | product_sales_90d | TABLE/VIEW | DELETE |
| service_role | product_sales_90d | TABLE/VIEW | INSERT |
| service_role | product_sales_90d | TABLE/VIEW | REFERENCES |
| service_role | product_sales_90d | TABLE/VIEW | SELECT |
| service_role | product_sales_90d | TABLE/VIEW | TRIGGER |
| service_role | product_sales_90d | TABLE/VIEW | TRUNCATE |
| service_role | product_sales_90d | TABLE/VIEW | UPDATE |
| service_role | products | TABLE/VIEW | DELETE |
| service_role | products | TABLE/VIEW | INSERT |
| service_role | products | TABLE/VIEW | REFERENCES |
| service_role | products | TABLE/VIEW | SELECT |
| service_role | products | TABLE/VIEW | TRIGGER |
| service_role | products | TABLE/VIEW | TRUNCATE |
| service_role | products | TABLE/VIEW | UPDATE |
| service_role | profiles | TABLE/VIEW | DELETE |
| service_role | profiles | TABLE/VIEW | INSERT |
| service_role | profiles | TABLE/VIEW | REFERENCES |
| service_role | profiles | TABLE/VIEW | SELECT |
| service_role | profiles | TABLE/VIEW | TRIGGER |
| service_role | profiles | TABLE/VIEW | TRUNCATE |
| service_role | profiles | TABLE/VIEW | UPDATE |
| service_role | return_requests | TABLE/VIEW | DELETE |
| service_role | return_requests | TABLE/VIEW | INSERT |
| service_role | return_requests | TABLE/VIEW | REFERENCES |
| service_role | return_requests | TABLE/VIEW | SELECT |
| service_role | return_requests | TABLE/VIEW | TRIGGER |
| service_role | return_requests | TABLE/VIEW | TRUNCATE |
| service_role | return_requests | TABLE/VIEW | UPDATE |
| service_role | reviews | TABLE/VIEW | DELETE |
| service_role | reviews | TABLE/VIEW | INSERT |
| service_role | reviews | TABLE/VIEW | REFERENCES |
| service_role | reviews | TABLE/VIEW | SELECT |
| service_role | reviews | TABLE/VIEW | TRIGGER |
| service_role | reviews | TABLE/VIEW | TRUNCATE |
| service_role | reviews | TABLE/VIEW | UPDATE |
| service_role | search_logs | TABLE/VIEW | DELETE |
| service_role | search_logs | TABLE/VIEW | INSERT |
| service_role | search_logs | TABLE/VIEW | REFERENCES |
| service_role | search_logs | TABLE/VIEW | SELECT |
| service_role | search_logs | TABLE/VIEW | TRIGGER |
| service_role | search_logs | TABLE/VIEW | TRUNCATE |
| service_role | search_logs | TABLE/VIEW | UPDATE |
| service_role | search_suggestion_blocklist | TABLE/VIEW | DELETE |
| service_role | search_suggestion_blocklist | TABLE/VIEW | INSERT |
| service_role | search_suggestion_blocklist | TABLE/VIEW | REFERENCES |
| service_role | search_suggestion_blocklist | TABLE/VIEW | SELECT |
| service_role | search_suggestion_blocklist | TABLE/VIEW | TRIGGER |
| service_role | search_suggestion_blocklist | TABLE/VIEW | TRUNCATE |
| service_role | search_suggestion_blocklist | TABLE/VIEW | UPDATE |
| service_role | search_synonym_groups | TABLE/VIEW | DELETE |
| service_role | search_synonym_groups | TABLE/VIEW | INSERT |
| service_role | search_synonym_groups | TABLE/VIEW | REFERENCES |
| service_role | search_synonym_groups | TABLE/VIEW | SELECT |
| service_role | search_synonym_groups | TABLE/VIEW | TRIGGER |
| service_role | search_synonym_groups | TABLE/VIEW | TRUNCATE |
| service_role | search_synonym_groups | TABLE/VIEW | UPDATE |
| service_role | seller_api_keys | TABLE/VIEW | DELETE |
| service_role | seller_api_keys | TABLE/VIEW | INSERT |
| service_role | seller_api_keys | TABLE/VIEW | REFERENCES |
| service_role | seller_api_keys | TABLE/VIEW | SELECT |
| service_role | seller_api_keys | TABLE/VIEW | TRIGGER |
| service_role | seller_api_keys | TABLE/VIEW | TRUNCATE |
| service_role | seller_api_keys | TABLE/VIEW | UPDATE |
| service_role | seller_api_message_logs | TABLE/VIEW | DELETE |
| service_role | seller_api_message_logs | TABLE/VIEW | INSERT |
| service_role | seller_api_message_logs | TABLE/VIEW | REFERENCES |
| service_role | seller_api_message_logs | TABLE/VIEW | SELECT |
| service_role | seller_api_message_logs | TABLE/VIEW | TRIGGER |
| service_role | seller_api_message_logs | TABLE/VIEW | TRUNCATE |
| service_role | seller_api_message_logs | TABLE/VIEW | UPDATE |
| service_role | seller_api_request_logs | TABLE/VIEW | DELETE |
| service_role | seller_api_request_logs | TABLE/VIEW | INSERT |
| service_role | seller_api_request_logs | TABLE/VIEW | REFERENCES |
| service_role | seller_api_request_logs | TABLE/VIEW | SELECT |
| service_role | seller_api_request_logs | TABLE/VIEW | TRIGGER |
| service_role | seller_api_request_logs | TABLE/VIEW | TRUNCATE |
| service_role | seller_api_request_logs | TABLE/VIEW | UPDATE |
| service_role | seller_coupon_redemptions | TABLE/VIEW | DELETE |
| service_role | seller_coupon_redemptions | TABLE/VIEW | INSERT |
| service_role | seller_coupon_redemptions | TABLE/VIEW | REFERENCES |
| service_role | seller_coupon_redemptions | TABLE/VIEW | SELECT |
| service_role | seller_coupon_redemptions | TABLE/VIEW | TRIGGER |
| service_role | seller_coupon_redemptions | TABLE/VIEW | TRUNCATE |
| service_role | seller_coupon_redemptions | TABLE/VIEW | UPDATE |
| service_role | seller_coupons | TABLE/VIEW | DELETE |
| service_role | seller_coupons | TABLE/VIEW | INSERT |
| service_role | seller_coupons | TABLE/VIEW | REFERENCES |
| service_role | seller_coupons | TABLE/VIEW | SELECT |
| service_role | seller_coupons | TABLE/VIEW | TRIGGER |
| service_role | seller_coupons | TABLE/VIEW | TRUNCATE |
| service_role | seller_coupons | TABLE/VIEW | UPDATE |
| service_role | seller_customers | TABLE/VIEW | DELETE |
| service_role | seller_customers | TABLE/VIEW | INSERT |
| service_role | seller_customers | TABLE/VIEW | REFERENCES |
| service_role | seller_customers | TABLE/VIEW | SELECT |
| service_role | seller_customers | TABLE/VIEW | TRIGGER |
| service_role | seller_customers | TABLE/VIEW | TRUNCATE |
| service_role | seller_customers | TABLE/VIEW | UPDATE |
| service_role | seller_health_snapshots | TABLE/VIEW | DELETE |
| service_role | seller_health_snapshots | TABLE/VIEW | INSERT |
| service_role | seller_health_snapshots | TABLE/VIEW | REFERENCES |
| service_role | seller_health_snapshots | TABLE/VIEW | SELECT |
| service_role | seller_health_snapshots | TABLE/VIEW | TRIGGER |
| service_role | seller_health_snapshots | TABLE/VIEW | TRUNCATE |
| service_role | seller_health_snapshots | TABLE/VIEW | UPDATE |
| service_role | seller_mcp_connections | TABLE/VIEW | DELETE |
| service_role | seller_mcp_connections | TABLE/VIEW | INSERT |
| service_role | seller_mcp_connections | TABLE/VIEW | REFERENCES |
| service_role | seller_mcp_connections | TABLE/VIEW | SELECT |
| service_role | seller_mcp_connections | TABLE/VIEW | TRIGGER |
| service_role | seller_mcp_connections | TABLE/VIEW | TRUNCATE |
| service_role | seller_mcp_connections | TABLE/VIEW | UPDATE |
| service_role | seller_message_templates | TABLE/VIEW | DELETE |
| service_role | seller_message_templates | TABLE/VIEW | INSERT |
| service_role | seller_message_templates | TABLE/VIEW | REFERENCES |
| service_role | seller_message_templates | TABLE/VIEW | SELECT |
| service_role | seller_message_templates | TABLE/VIEW | TRIGGER |
| service_role | seller_message_templates | TABLE/VIEW | TRUNCATE |
| service_role | seller_message_templates | TABLE/VIEW | UPDATE |
| service_role | seller_password_change_requests | TABLE/VIEW | DELETE |
| service_role | seller_password_change_requests | TABLE/VIEW | INSERT |
| service_role | seller_password_change_requests | TABLE/VIEW | REFERENCES |
| service_role | seller_password_change_requests | TABLE/VIEW | SELECT |
| service_role | seller_password_change_requests | TABLE/VIEW | TRIGGER |
| service_role | seller_password_change_requests | TABLE/VIEW | TRUNCATE |
| service_role | seller_password_change_requests | TABLE/VIEW | UPDATE |
| service_role | seller_payouts | TABLE/VIEW | DELETE |
| service_role | seller_payouts | TABLE/VIEW | INSERT |
| service_role | seller_payouts | TABLE/VIEW | REFERENCES |
| service_role | seller_payouts | TABLE/VIEW | SELECT |
| service_role | seller_payouts | TABLE/VIEW | TRIGGER |
| service_role | seller_payouts | TABLE/VIEW | TRUNCATE |
| service_role | seller_payouts | TABLE/VIEW | UPDATE |
| service_role | seller_penalties | TABLE/VIEW | DELETE |
| service_role | seller_penalties | TABLE/VIEW | INSERT |
| service_role | seller_penalties | TABLE/VIEW | REFERENCES |
| service_role | seller_penalties | TABLE/VIEW | SELECT |
| service_role | seller_penalties | TABLE/VIEW | TRIGGER |
| service_role | seller_penalties | TABLE/VIEW | TRUNCATE |
| service_role | seller_penalties | TABLE/VIEW | UPDATE |
| service_role | seller_product_request_quotes | TABLE/VIEW | DELETE |
| service_role | seller_product_request_quotes | TABLE/VIEW | INSERT |
| service_role | seller_product_request_quotes | TABLE/VIEW | REFERENCES |
| service_role | seller_product_request_quotes | TABLE/VIEW | SELECT |
| service_role | seller_product_request_quotes | TABLE/VIEW | TRIGGER |
| service_role | seller_product_request_quotes | TABLE/VIEW | TRUNCATE |
| service_role | seller_product_request_quotes | TABLE/VIEW | UPDATE |
| service_role | seller_product_request_settings | TABLE/VIEW | DELETE |
| service_role | seller_product_request_settings | TABLE/VIEW | INSERT |
| service_role | seller_product_request_settings | TABLE/VIEW | REFERENCES |
| service_role | seller_product_request_settings | TABLE/VIEW | SELECT |
| service_role | seller_product_request_settings | TABLE/VIEW | TRIGGER |
| service_role | seller_product_request_settings | TABLE/VIEW | TRUNCATE |
| service_role | seller_product_request_settings | TABLE/VIEW | UPDATE |
| service_role | seller_store_settings_edits | TABLE/VIEW | DELETE |
| service_role | seller_store_settings_edits | TABLE/VIEW | INSERT |
| service_role | seller_store_settings_edits | TABLE/VIEW | REFERENCES |
| service_role | seller_store_settings_edits | TABLE/VIEW | SELECT |
| service_role | seller_store_settings_edits | TABLE/VIEW | TRIGGER |
| service_role | seller_store_settings_edits | TABLE/VIEW | TRUNCATE |
| service_role | seller_store_settings_edits | TABLE/VIEW | UPDATE |
| service_role | seller_support_messages | TABLE/VIEW | DELETE |
| service_role | seller_support_messages | TABLE/VIEW | INSERT |
| service_role | seller_support_messages | TABLE/VIEW | REFERENCES |
| service_role | seller_support_messages | TABLE/VIEW | SELECT |
| service_role | seller_support_messages | TABLE/VIEW | TRIGGER |
| service_role | seller_support_messages | TABLE/VIEW | TRUNCATE |
| service_role | seller_support_messages | TABLE/VIEW | UPDATE |
| service_role | [long value redacted] | TABLE/VIEW | DELETE |
| service_role | [long value redacted] | TABLE/VIEW | INSERT |
| service_role | [long value redacted] | TABLE/VIEW | REFERENCES |
| service_role | [long value redacted] | TABLE/VIEW | SELECT |
| service_role | [long value redacted] | TABLE/VIEW | TRIGGER |
| service_role | [long value redacted] | TABLE/VIEW | TRUNCATE |
| service_role | [long value redacted] | TABLE/VIEW | UPDATE |
| service_role | seller_wallet_transactions | TABLE/VIEW | DELETE |
| service_role | seller_wallet_transactions | TABLE/VIEW | INSERT |
| service_role | seller_wallet_transactions | TABLE/VIEW | REFERENCES |
| service_role | seller_wallet_transactions | TABLE/VIEW | SELECT |
| service_role | seller_wallet_transactions | TABLE/VIEW | TRIGGER |
| service_role | seller_wallet_transactions | TABLE/VIEW | TRUNCATE |
| service_role | seller_wallet_transactions | TABLE/VIEW | UPDATE |
| service_role | seller_wallets | TABLE/VIEW | DELETE |
| service_role | seller_wallets | TABLE/VIEW | INSERT |
| service_role | seller_wallets | TABLE/VIEW | REFERENCES |
| service_role | seller_wallets | TABLE/VIEW | SELECT |
| service_role | seller_wallets | TABLE/VIEW | TRIGGER |
| service_role | seller_wallets | TABLE/VIEW | TRUNCATE |
| service_role | seller_wallets | TABLE/VIEW | UPDATE |
| service_role | sellers | TABLE/VIEW | DELETE |
| service_role | sellers | TABLE/VIEW | INSERT |
| service_role | sellers | TABLE/VIEW | REFERENCES |
| service_role | sellers | TABLE/VIEW | SELECT |
| service_role | sellers | TABLE/VIEW | TRIGGER |
| service_role | sellers | TABLE/VIEW | TRUNCATE |
| service_role | sellers | TABLE/VIEW | UPDATE |
| service_role | shipment_trackings | TABLE/VIEW | DELETE |
| service_role | shipment_trackings | TABLE/VIEW | INSERT |
| service_role | shipment_trackings | TABLE/VIEW | REFERENCES |
| service_role | shipment_trackings | TABLE/VIEW | SELECT |
| service_role | shipment_trackings | TABLE/VIEW | TRIGGER |
| service_role | shipment_trackings | TABLE/VIEW | TRUNCATE |
| service_role | shipment_trackings | TABLE/VIEW | UPDATE |
| service_role | site_visitor_sessions | TABLE/VIEW | DELETE |
| service_role | site_visitor_sessions | TABLE/VIEW | INSERT |
| service_role | site_visitor_sessions | TABLE/VIEW | REFERENCES |
| service_role | site_visitor_sessions | TABLE/VIEW | SELECT |
| service_role | site_visitor_sessions | TABLE/VIEW | TRIGGER |
| service_role | site_visitor_sessions | TABLE/VIEW | TRUNCATE |
| service_role | site_visitor_sessions | TABLE/VIEW | UPDATE |
| service_role | stripe_webhook_events | TABLE/VIEW | DELETE |
| service_role | stripe_webhook_events | TABLE/VIEW | INSERT |
| service_role | stripe_webhook_events | TABLE/VIEW | REFERENCES |
| service_role | stripe_webhook_events | TABLE/VIEW | SELECT |
| service_role | stripe_webhook_events | TABLE/VIEW | TRIGGER |
| service_role | stripe_webhook_events | TABLE/VIEW | TRUNCATE |
| service_role | stripe_webhook_events | TABLE/VIEW | UPDATE |
| service_role | tax_rates | TABLE/VIEW | DELETE |
| service_role | tax_rates | TABLE/VIEW | INSERT |
| service_role | tax_rates | TABLE/VIEW | REFERENCES |
| service_role | tax_rates | TABLE/VIEW | SELECT |
| service_role | tax_rates | TABLE/VIEW | TRIGGER |
| service_role | tax_rates | TABLE/VIEW | TRUNCATE |
| service_role | tax_rates | TABLE/VIEW | UPDATE |
| service_role | tracking_events | TABLE/VIEW | DELETE |
| service_role | tracking_events | TABLE/VIEW | INSERT |
| service_role | tracking_events | TABLE/VIEW | REFERENCES |
| service_role | tracking_events | TABLE/VIEW | SELECT |
| service_role | tracking_events | TABLE/VIEW | TRIGGER |
| service_role | tracking_events | TABLE/VIEW | TRUNCATE |
| service_role | tracking_events | TABLE/VIEW | UPDATE |
| service_role | tracking_verifications | TABLE/VIEW | DELETE |
| service_role | tracking_verifications | TABLE/VIEW | INSERT |
| service_role | tracking_verifications | TABLE/VIEW | REFERENCES |
| service_role | tracking_verifications | TABLE/VIEW | SELECT |
| service_role | tracking_verifications | TABLE/VIEW | TRIGGER |
| service_role | tracking_verifications | TABLE/VIEW | TRUNCATE |
| service_role | tracking_verifications | TABLE/VIEW | UPDATE |
| service_role | us_states | TABLE/VIEW | DELETE |
| service_role | us_states | TABLE/VIEW | INSERT |
| service_role | us_states | TABLE/VIEW | REFERENCES |
| service_role | us_states | TABLE/VIEW | SELECT |
| service_role | us_states | TABLE/VIEW | TRIGGER |
| service_role | us_states | TABLE/VIEW | TRUNCATE |
| service_role | us_states | TABLE/VIEW | UPDATE |
| service_role | user_oauth_connections | TABLE/VIEW | DELETE |
| service_role | user_oauth_connections | TABLE/VIEW | INSERT |
| service_role | user_oauth_connections | TABLE/VIEW | REFERENCES |
| service_role | user_oauth_connections | TABLE/VIEW | SELECT |
| service_role | user_oauth_connections | TABLE/VIEW | TRIGGER |
| service_role | user_oauth_connections | TABLE/VIEW | TRUNCATE |
| service_role | user_oauth_connections | TABLE/VIEW | UPDATE |
| service_role | user_security_activity | TABLE/VIEW | DELETE |
| service_role | user_security_activity | TABLE/VIEW | INSERT |
| service_role | user_security_activity | TABLE/VIEW | REFERENCES |
| service_role | user_security_activity | TABLE/VIEW | SELECT |
| service_role | user_security_activity | TABLE/VIEW | TRIGGER |
| service_role | user_security_activity | TABLE/VIEW | TRUNCATE |
| service_role | user_security_activity | TABLE/VIEW | UPDATE |
| service_role | user_security_codes | TABLE/VIEW | DELETE |
| service_role | user_security_codes | TABLE/VIEW | INSERT |
| service_role | user_security_codes | TABLE/VIEW | REFERENCES |
| service_role | user_security_codes | TABLE/VIEW | SELECT |
| service_role | user_security_codes | TABLE/VIEW | TRIGGER |
| service_role | user_security_codes | TABLE/VIEW | TRUNCATE |
| service_role | user_security_codes | TABLE/VIEW | UPDATE |
| service_role | user_sessions | TABLE/VIEW | DELETE |
| service_role | user_sessions | TABLE/VIEW | INSERT |
| service_role | user_sessions | TABLE/VIEW | REFERENCES |
| service_role | user_sessions | TABLE/VIEW | SELECT |
| service_role | user_sessions | TABLE/VIEW | TRIGGER |
| service_role | user_sessions | TABLE/VIEW | TRUNCATE |
| service_role | user_sessions | TABLE/VIEW | UPDATE |
| service_role | users | TABLE/VIEW | DELETE |
| service_role | users | TABLE/VIEW | INSERT |
| service_role | users | TABLE/VIEW | REFERENCES |
| service_role | users | TABLE/VIEW | SELECT |
| service_role | users | TABLE/VIEW | TRIGGER |
| service_role | users | TABLE/VIEW | TRUNCATE |
| service_role | users | TABLE/VIEW | UPDATE |
| anon | public.buyer_product_request_code_seq | SEQUENCE | SELECT |
| anon | public.buyer_product_request_code_seq | SEQUENCE | UPDATE |
| anon | public.buyer_product_request_code_seq | SEQUENCE | USAGE |
| anon | public.currency_rates_id_seq | SEQUENCE | SELECT |
| anon | public.currency_rates_id_seq | SEQUENCE | UPDATE |
| anon | public.currency_rates_id_seq | SEQUENCE | USAGE |
| anon | public.tax_rates_id_seq | SEQUENCE | SELECT |
| anon | public.tax_rates_id_seq | SEQUENCE | UPDATE |
| anon | public.tax_rates_id_seq | SEQUENCE | USAGE |
| authenticated | public.buyer_product_request_code_seq | SEQUENCE | SELECT |
| authenticated | public.buyer_product_request_code_seq | SEQUENCE | UPDATE |
| authenticated | public.buyer_product_request_code_seq | SEQUENCE | USAGE |
| authenticated | public.currency_rates_id_seq | SEQUENCE | SELECT |
| authenticated | public.currency_rates_id_seq | SEQUENCE | UPDATE |
| authenticated | public.currency_rates_id_seq | SEQUENCE | USAGE |
| authenticated | public.tax_rates_id_seq | SEQUENCE | SELECT |
| authenticated | public.tax_rates_id_seq | SEQUENCE | UPDATE |
| authenticated | public.tax_rates_id_seq | SEQUENCE | USAGE |
| service_role | public.buyer_product_request_code_seq | SEQUENCE | SELECT |
| service_role | public.buyer_product_request_code_seq | SEQUENCE | UPDATE |
| service_role | public.buyer_product_request_code_seq | SEQUENCE | USAGE |
| service_role | public.currency_rates_id_seq | SEQUENCE | SELECT |
| service_role | public.currency_rates_id_seq | SEQUENCE | UPDATE |
| service_role | public.currency_rates_id_seq | SEQUENCE | USAGE |
| service_role | public.tax_rates_id_seq | SEQUENCE | SELECT |
| service_role | public.tax_rates_id_seq | SEQUENCE | UPDATE |
| service_role | public.tax_rates_id_seq | SEQUENCE | USAGE |

## Supabase Auth user count

| Count |
| --- |
| 1 |

## Supabase Auth providers

| Provider | Identity count |
| --- | --- |
| email | 1 |

## Storage buckets

| Bucket | Public | Object count | Total bytes |
| --- | --- | --- | --- |
| AGREEMENTS | false | 5 | 24,898 |
| blog-covers | true | 5 | 6,431,453 |
| BUYER AVATARS | true | 0 | 0 |
| BUYER_DATA | false | 0 | 0 |
| BUYERS_COMPLAIN | false | 0 | 0 |
| BUYERS_REVIEW | false | 5 | 19,700,622 |
| DISPUTES | false | 0 | 0 |
| home-banners | true | 16 | 3,211,526 |
| SELLER DESCRIPTION PICTURE | true | 1,758 | 234,990,401 |
| SELLER_COMPLAINS | false | 0 | 0 |
| SELLER_DATA | false | 0 | 0 |
| seller-documents | true | 0 | 0 |
| SELLER-DOCUMENTS | false | 21 | 17,516,320 |
| sponsorship-assets | false | 0 | 0 |
| VARIENT IMAGES | true | 793 | 44,339,500 |

## Realtime publications

| Publication | Schema | Table |
| --- | --- | --- |
| supabase_realtime | public | chat_messages |
| supabase_realtime | public | notifications |
| supabase_realtime | public | seller_support_messages |
| [long value redacted] | realtime | messages_2026_10_30 |
| [long value redacted] | realtime | messages_2026_10_31 |
| [long value redacted] | realtime | messages_2026_11_01 |
| [long value redacted] | realtime | messages_2026_11_02 |
| [long value redacted] | realtime | messages_2026_11_03 |
| [long value redacted] | realtime | messages_2026_11_04 |
| [long value redacted] | realtime | messages_2026_11_05 |

## pg_cron jobs

| Job ID | Schedule | Database | Role | Active | Command (literals redacted) |
| --- | --- | --- | --- | --- | --- |
| 1 | 15 3 * * * | postgres | postgres | true | SELECT public.[long value redacted](); |

## Migration risks

- RLS is enabled but public.accepted_offers has no policies; non-owner access may be denied.
- RLS is enabled but public.agreement_acceptances has no policies; non-owner access may be denied.
- RLS is enabled but public.agreement_templates has no policies; non-owner access may be denied.
- RLS is enabled but public.agreement_versions has no policies; non-owner access may be denied.
- RLS is enabled but public.blog_posts has no policies; non-owner access may be denied.
- RLS is enabled but public.brand_approval_requests has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_cart_items has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_engagement_items has no policies; non-owner access may be denied.
- RLS is enabled but public.[long value redacted] has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_product_requests has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_stats has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_support_messages has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_tier_history has no policies; non-owner access may be denied.
- RLS is enabled but public.buyer_wishlist_items has no policies; non-owner access may be denied.
- RLS is enabled but public.cancellation_messages has no policies; non-owner access may be denied.
- RLS is enabled but public.complaint_admin_replies has no policies; non-owner access may be denied.
- RLS is enabled but public.complaints has no policies; non-owner access may be denied.
- RLS is enabled but public.dispute_activity_log has no policies; non-owner access may be denied.
- RLS is enabled but public.dispute_messages has no policies; non-owner access may be denied.
- RLS is enabled but public.disputes has no policies; non-owner access may be denied.
- RLS is enabled but public.email_logs has no policies; non-owner access may be denied.
- RLS is enabled but public.email_templates has no policies; non-owner access may be denied.
- RLS is enabled but public.offer_history has no policies; non-owner access may be denied.
- RLS is enabled but public.offers has no policies; non-owner access may be denied.
- RLS is enabled but public.order_email_log has no policies; non-owner access may be denied.
- RLS is enabled but public.order_items has no policies; non-owner access may be denied.
- RLS is enabled but public.order_status_history has no policies; non-owner access may be denied.
- RLS is enabled but public.paid_promotions has no policies; non-owner access may be denied.
- RLS is enabled but public.return_requests has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_coupon_redemptions has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_coupons has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_customers has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_health_snapshots has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_message_templates has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_penalties has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_product_request_quotes has no policies; non-owner access may be denied.
- RLS is enabled but public.seller_product_request_settings has no policies; non-owner access may be denied.
- RLS is enabled but public.tracking_verifications has no policies; non-owner access may be denied.
- anon/authenticated have 418 direct public table/routine grant(s); review authorization before changing schema.
- Public table row counts are planner estimates and may be stale.

