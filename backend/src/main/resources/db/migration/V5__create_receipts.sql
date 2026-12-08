-- レシート本体
CREATE TABLE receipts (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    purchase_date DATE NOT NULL,
    store_name VARCHAR(255),
    total_amount INTEGER NOT NULL,
    memo VARCHAR(1000),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_receipts_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_receipts_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_receipts_total_amount
        CHECK (total_amount > 0)
);

-- レシート商品明細
CREATE TABLE receipt_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    receipt_id BIGINT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price INTEGER NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_receipt_items_receipt
        FOREIGN KEY (receipt_id)
        REFERENCES receipts(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_receipt_items_quantity
        CHECK (quantity > 0),

    CONSTRAINT chk_receipt_items_unit_price
        CHECK (unit_price >= 0)
);

-- ユーザー別・購入日別の検索用
CREATE INDEX idx_receipts_user_purchase_date
    ON receipts(user_id, purchase_date);

-- カテゴリ別の検索用
CREATE INDEX idx_receipts_category
    ON receipts(category_id);

-- レシートに紐づく明細の検索用
CREATE INDEX idx_receipt_items_receipt
    ON receipt_items(receipt_id);
