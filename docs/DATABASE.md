# Database Design — Delivery API

> Projeto: API de delivery para pizzaria, burgeria e lanchonete  
> Banco de dados: **MySQL 8+**  
> Convenção: nomes em **inglês**, snake_case, timestamps em UTC

---

## 1. Diagrama de Entidade e Relacionamento (DER)

```mermaid
erDiagram
    USERS {
        BIGINT          id            PK
        VARCHAR(100)    name
        VARCHAR(150)    email         UK
        VARCHAR(255)    password_hash
        ENUM            role
        TINYINT(1)      is_active
        DATETIME        created_at
        DATETIME        updated_at
    }

    CATEGORIES {
        BIGINT          id            PK
        VARCHAR(100)    name          UK
        VARCHAR(255)    description
        VARCHAR(500)    image_url
        TINYINT(1)      is_active
        DATETIME        created_at
        DATETIME        updated_at
    }

    ITEMS {
        BIGINT          id            PK
        BIGINT          category_id   FK
        VARCHAR(150)    name
        TEXT            description
        DECIMAL(10_2)   price
        VARCHAR(500)    image_url
        TINYINT(1)      is_available
        DATETIME        created_at
        DATETIME        updated_at
    }

    CARTS {
        BIGINT          id            PK
        VARCHAR(64)     session_token UK
        DATETIME        expires_at
        DATETIME        created_at
        DATETIME        updated_at
    }

    CART_ITEMS {
        BIGINT          id            PK
        BIGINT          cart_id       FK
        BIGINT          item_id       FK
        SMALLINT        quantity
        DECIMAL(10_2)   unit_price
        VARCHAR(255)    notes
        DATETIME        created_at
        DATETIME        updated_at
    }

    ORDERS {
        BIGINT          id              PK
        VARCHAR(20)     order_number    UK
        VARCHAR(100)    customer_name
        VARCHAR(150)    customer_email
        VARCHAR(20)     customer_phone
        VARCHAR(200)    delivery_street
        VARCHAR(20)     delivery_number
        VARCHAR(100)    delivery_complement
        VARCHAR(100)    delivery_neighborhood
        VARCHAR(100)    delivery_city
        CHAR(2)         delivery_state
        VARCHAR(10)     delivery_zip_code
        DECIMAL(10_2)   total_amount
        ENUM            status
        ENUM            payment_method
        TEXT            notes
        DATETIME        created_at
        DATETIME        updated_at
    }

    ORDER_ITEMS {
        BIGINT          id            PK
        BIGINT          order_id      FK
        BIGINT          item_id       FK
        VARCHAR(150)    item_name
        SMALLINT        quantity
        DECIMAL(10_2)   unit_price
        DECIMAL(10_2)   subtotal
        VARCHAR(255)    notes
        DATETIME        created_at
    }

    CATEGORIES    ||--o{    ITEMS        : "has many"
    ITEMS         ||--o{    CART_ITEMS   : "referenced in"
    CARTS         ||--o{    CART_ITEMS   : "contains"
    ITEMS         ||--o{    ORDER_ITEMS  : "referenced in"
    ORDERS        ||--o{    ORDER_ITEMS  : "contains"
```

---

## 2. Descrição das Tabelas e Tipagem dos Campos

### 2.1 `users` — Usuários do sistema (admin / staff)

| Coluna          | Tipo MySQL              | Nullable | Default             | Descrição                              |
|-----------------|-------------------------|----------|---------------------|----------------------------------------|
| `id`            | `BIGINT UNSIGNED`       | NO       | AUTO_INCREMENT      | Chave primária                         |
| `name`          | `VARCHAR(100)`          | NO       | —                   | Nome completo do usuário               |
| `email`         | `VARCHAR(150)`          | NO       | —                   | E-mail único para login                |
| `password_hash` | `VARCHAR(255)`          | NO       | —                   | Hash bcrypt da senha                   |
| `role`          | `ENUM('admin','staff')` | NO       | `'staff'`           | Perfil de acesso                       |
| `is_active`     | `TINYINT(1)`            | NO       | `1`                 | Flag de conta ativa                    |
| `created_at`    | `DATETIME`              | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)             |
| `updated_at`    | `DATETIME`              | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, UNIQUE `email`

---

### 2.2 `categories` — Categorias de produtos

| Coluna        | Tipo MySQL      | Nullable | Default             | Descrição                              |
|---------------|-----------------|----------|---------------------|----------------------------------------|
| `id`          | `BIGINT UNSIGNED` | NO     | AUTO_INCREMENT      | Chave primária                         |
| `name`        | `VARCHAR(100)`  | NO       | —                   | Nome da categoria (ex: Pizzas, Burgers)|
| `description` | `VARCHAR(255)`  | YES      | NULL                | Descrição opcional                     |
| `image_url`   | `VARCHAR(500)`  | YES      | NULL                | URL da imagem de capa                  |
| `is_active`   | `TINYINT(1)`    | NO       | `1`                 | Categoria visível para clientes        |
| `created_at`  | `DATETIME`      | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)             |
| `updated_at`  | `DATETIME`      | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, UNIQUE `name`

---

### 2.3 `items` — Produtos (pizzas, burgers, lanches etc.)

| Coluna          | Tipo MySQL        | Nullable | Default             | Descrição                              |
|-----------------|-------------------|----------|---------------------|----------------------------------------|
| `id`            | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT      | Chave primária                         |
| `category_id`   | `BIGINT UNSIGNED` | NO       | —                   | FK → `categories.id`                  |
| `name`          | `VARCHAR(150)`    | NO       | —                   | Nome do produto                        |
| `description`   | `TEXT`            | YES      | NULL                | Descrição detalhada                    |
| `price`         | `DECIMAL(10,2)`   | NO       | —                   | Preço de venda em R$                   |
| `image_url`     | `VARCHAR(500)`    | YES      | NULL                | URL da foto do produto                 |
| `is_available`  | `TINYINT(1)`      | NO       | `1`                 | Produto disponível para pedido         |
| `created_at`    | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)             |
| `updated_at`    | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, FK `category_id`, INDEX `(is_available)`, INDEX `(name)`

---

### 2.4 `carts` — Sessões de carrinho

| Coluna          | Tipo MySQL        | Nullable | Default             | Descrição                              |
|-----------------|-------------------|----------|---------------------|----------------------------------------|
| `id`            | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT      | Chave primária                         |
| `session_token` | `VARCHAR(64)`     | NO       | —                   | Token único da sessão (UUID v4)        |
| `expires_at`    | `DATETIME`        | NO       | —                   | Expiração do carrinho                  |
| `created_at`    | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)             |
| `updated_at`    | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, UNIQUE `session_token`, INDEX `(expires_at)`

---

### 2.5 `cart_items` — Itens do carrinho

| Coluna       | Tipo MySQL        | Nullable | Default             | Descrição                              |
|--------------|-------------------|----------|---------------------|----------------------------------------|
| `id`         | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT      | Chave primária                         |
| `cart_id`    | `BIGINT UNSIGNED` | NO       | —                   | FK → `carts.id`                       |
| `item_id`    | `BIGINT UNSIGNED` | NO       | —                   | FK → `items.id`                       |
| `quantity`   | `SMALLINT UNSIGNED` | NO     | `1`                 | Quantidade do item                     |
| `unit_price` | `DECIMAL(10,2)`   | NO       | —                   | Preço unitário no momento da adição    |
| `notes`      | `VARCHAR(255)`    | YES      | NULL                | Obs. do cliente (ex: sem cebola)       |
| `created_at` | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)             |
| `updated_at` | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, FK `cart_id`, FK `item_id`, UNIQUE `(cart_id, item_id)`

---

### 2.6 `orders` — Pedidos finalizados

| Coluna                   | Tipo MySQL                                                         | Nullable | Default             | Descrição                              |
|--------------------------|--------------------------------------------------------------------|----------|---------------------|----------------------------------------|
| `id`                     | `BIGINT UNSIGNED`                                                  | NO       | AUTO_INCREMENT      | Chave primária                         |
| `order_number`           | `VARCHAR(20)`                                                      | NO       | —                   | Número legível do pedido (ex: ORD-0001)|
| `customer_name`          | `VARCHAR(100)`                                                     | NO       | —                   | Nome do cliente                        |
| `customer_email`         | `VARCHAR(150)`                                                     | NO       | —                   | E-mail do cliente                      |
| `customer_phone`         | `VARCHAR(20)`                                                      | NO       | —                   | Telefone / WhatsApp (com DDD)          |
| `delivery_street`        | `VARCHAR(200)`                                                     | NO       | —                   | Logradouro                             |
| `delivery_number`        | `VARCHAR(20)`                                                      | NO       | —                   | Número do imóvel                       |
| `delivery_complement`    | `VARCHAR(100)`                                                     | YES      | NULL                | Complemento (apto, bloco etc.)         |
| `delivery_neighborhood`  | `VARCHAR(100)`                                                     | NO       | —                   | Bairro                                 |
| `delivery_city`          | `VARCHAR(100)`                                                     | NO       | —                   | Cidade                                 |
| `delivery_state`         | `CHAR(2)`                                                          | NO       | —                   | UF (ex: SP, RJ)                        |
| `delivery_zip_code`      | `VARCHAR(10)`                                                      | NO       | —                   | CEP                                    |
| `total_amount`           | `DECIMAL(10,2)`                                                    | NO       | —                   | Valor total do pedido em R$            |
| `status`                 | `ENUM('pending','confirmed','preparing','delivering','delivered','cancelled')` | NO | `'pending'` | Status do pedido                |
| `payment_method`         | `ENUM('cash','credit_card','debit_card','pix')`                    | NO       | —                   | Forma de pagamento escolhida           |
| `notes`                  | `TEXT`                                                             | YES      | NULL                | Observações gerais do pedido           |
| `created_at`             | `DATETIME`                                                         | NO       | `CURRENT_TIMESTAMP` | Data/hora do pedido (UTC)              |
| `updated_at`             | `DATETIME`                                                         | NO       | `CURRENT_TIMESTAMP` | Última atualização (UTC)               |

**Índices:** PK `id`, UNIQUE `order_number`, INDEX `(status)`, INDEX `(customer_email)`, INDEX `(customer_phone)`, INDEX `(created_at)`

---

### 2.7 `order_items` — Itens de um pedido (snapshot)

| Coluna       | Tipo MySQL        | Nullable | Default             | Descrição                                  |
|--------------|-------------------|----------|---------------------|--------------------------------------------|
| `id`         | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT      | Chave primária                             |
| `order_id`   | `BIGINT UNSIGNED` | NO       | —                   | FK → `orders.id`                          |
| `item_id`    | `BIGINT UNSIGNED` | YES      | NULL                | FK → `items.id` (NULL se item foi deletado)|
| `item_name`  | `VARCHAR(150)`    | NO       | —                   | Nome do produto no momento do pedido       |
| `quantity`   | `SMALLINT UNSIGNED` | NO     | —                   | Quantidade pedida                          |
| `unit_price` | `DECIMAL(10,2)`   | NO       | —                   | Preço unitário no momento do pedido        |
| `subtotal`   | `DECIMAL(10,2)`   | NO       | —                   | `quantity × unit_price`                   |
| `notes`      | `VARCHAR(255)`    | YES      | NULL                | Obs. do cliente para este item             |
| `created_at` | `DATETIME`        | NO       | `CURRENT_TIMESTAMP` | Data/hora de criação (UTC)                 |

**Índices:** PK `id`, FK `order_id`, FK `item_id`

---

## 3. Script de Criação das Tabelas (MySQL 8+)

```sql
-- ============================================================
--  Delivery API — DDL Script
--  Engine: InnoDB | Charset: utf8mb4 | Collation: utf8mb4_unicode_ci
--  Gerado em: 2026-10-24
-- ============================================================

CREATE DATABASE IF NOT EXISTS delivery_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE delivery_db;

-- ------------------------------------------------------------
-- 1. users
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id            BIGINT UNSIGNED   NOT NULL AUTO_INCREMENT,
    name          VARCHAR(100)      NOT NULL,
    email         VARCHAR(150)      NOT NULL,
    password_hash VARCHAR(255)      NOT NULL,
    role          ENUM('admin','staff') NOT NULL DEFAULT 'staff',
    is_active     TINYINT(1)        NOT NULL DEFAULT 1,
    created_at    DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP
                                             ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Admin and staff accounts for back-office access';


-- ------------------------------------------------------------
-- 2. categories
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name        VARCHAR(100)    NOT NULL,
    description VARCHAR(255)        NULL DEFAULT NULL,
    image_url   VARCHAR(500)        NULL DEFAULT NULL,
    is_active   TINYINT(1)      NOT NULL DEFAULT 1,
    created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP
                                         ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_categories PRIMARY KEY (id),
    CONSTRAINT uq_categories_name UNIQUE (name)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Product categories (e.g. Pizzas, Burgers, Snacks)';


-- ------------------------------------------------------------
-- 3. items  (products: pizza, burger, snack, etc.)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS items (
    id           BIGINT UNSIGNED  NOT NULL AUTO_INCREMENT,
    category_id  BIGINT UNSIGNED  NOT NULL,
    name         VARCHAR(150)     NOT NULL,
    description  TEXT                 NULL DEFAULT NULL,
    price        DECIMAL(10,2)    NOT NULL,
    image_url    VARCHAR(500)         NULL DEFAULT NULL,
    is_available TINYINT(1)       NOT NULL DEFAULT 1,
    created_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP
                                           ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_items         PRIMARY KEY (id),
    CONSTRAINT fk_items_category FOREIGN KEY (category_id)
        REFERENCES categories (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    INDEX idx_items_category    (category_id),
    INDEX idx_items_available   (is_available),
    INDEX idx_items_name        (name)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Menu items: pizzas, burgers, snacks and any other product';


-- ------------------------------------------------------------
-- 4. carts  (anonymous shopping cart sessions)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS carts (
    id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    session_token VARCHAR(64)     NOT NULL,
    expires_at    DATETIME        NOT NULL,
    created_at    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP
                                           ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_carts              PRIMARY KEY (id),
    CONSTRAINT uq_carts_token        UNIQUE (session_token),
    INDEX idx_carts_expires          (expires_at)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Customer cart sessions identified by a UUID token';


-- ------------------------------------------------------------
-- 5. cart_items
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS cart_items (
    id         BIGINT UNSIGNED   NOT NULL AUTO_INCREMENT,
    cart_id    BIGINT UNSIGNED   NOT NULL,
    item_id    BIGINT UNSIGNED   NOT NULL,
    quantity   SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2)     NOT NULL COMMENT 'Price snapshot at the time of addition',
    notes      VARCHAR(255)          NULL DEFAULT NULL,
    created_at DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP
                                          ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_cart_items         PRIMARY KEY (id),
    CONSTRAINT uq_cart_item_pair     UNIQUE (cart_id, item_id),
    CONSTRAINT fk_cart_items_cart    FOREIGN KEY (cart_id)
        REFERENCES carts (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_cart_items_item    FOREIGN KEY (item_id)
        REFERENCES items (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    INDEX idx_cart_items_cart        (cart_id),
    INDEX idx_cart_items_item        (item_id)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Items inside a customer cart';


-- ------------------------------------------------------------
-- 6. orders
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id                     BIGINT UNSIGNED   NOT NULL AUTO_INCREMENT,
    order_number           VARCHAR(20)       NOT NULL COMMENT 'Human-readable code, e.g. ORD-00001',
    customer_name          VARCHAR(100)      NOT NULL,
    customer_email         VARCHAR(150)      NOT NULL,
    customer_phone         VARCHAR(20)       NOT NULL COMMENT 'WhatsApp number with country code',
    delivery_street        VARCHAR(200)      NOT NULL,
    delivery_number        VARCHAR(20)       NOT NULL,
    delivery_complement    VARCHAR(100)          NULL DEFAULT NULL,
    delivery_neighborhood  VARCHAR(100)      NOT NULL,
    delivery_city          VARCHAR(100)      NOT NULL,
    delivery_state         CHAR(2)           NOT NULL COMMENT 'Brazilian UF code, e.g. SP',
    delivery_zip_code      VARCHAR(10)       NOT NULL,
    total_amount           DECIMAL(10,2)     NOT NULL,
    status                 ENUM(
                               'pending',
                               'confirmed',
                               'preparing',
                               'delivering',
                               'delivered',
                               'cancelled'
                           )                NOT NULL DEFAULT 'pending',
    payment_method         ENUM(
                               'cash',
                               'credit_card',
                               'debit_card',
                               'pix'
                           )                NOT NULL,
    notes                  TEXT                  NULL DEFAULT NULL,
    created_at             DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at             DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP
                                                      ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_orders             PRIMARY KEY (id),
    CONSTRAINT uq_orders_number      UNIQUE (order_number),
    INDEX idx_orders_status          (status),
    INDEX idx_orders_customer_email  (customer_email),
    INDEX idx_orders_customer_phone  (customer_phone),
    INDEX idx_orders_created_at      (created_at)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Customer orders with full delivery address and contact info';


-- ------------------------------------------------------------
-- 7. order_items  (immutable snapshot of items at order time)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
    id         BIGINT UNSIGNED   NOT NULL AUTO_INCREMENT,
    order_id   BIGINT UNSIGNED   NOT NULL,
    item_id    BIGINT UNSIGNED       NULL DEFAULT NULL COMMENT 'NULL if item was later deleted',
    item_name  VARCHAR(150)      NOT NULL COMMENT 'Snapshot of the product name',
    quantity   SMALLINT UNSIGNED NOT NULL,
    unit_price DECIMAL(10,2)     NOT NULL COMMENT 'Snapshot of price at order time',
    subtotal   DECIMAL(10,2)     NOT NULL COMMENT 'quantity * unit_price',
    notes      VARCHAR(255)          NULL DEFAULT NULL,
    created_at DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_order_items        PRIMARY KEY (id),
    CONSTRAINT fk_order_items_order  FOREIGN KEY (order_id)
        REFERENCES orders (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_order_items_item   FOREIGN KEY (item_id)
        REFERENCES items (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,
    INDEX idx_order_items_order      (order_id),
    INDEX idx_order_items_item       (item_id)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Immutable line items of each order (price snapshot)';
```

---

## 4. Relacionamentos (Resumo)

| Tabela pai   | Tabela filha  | Tipo         | FK              | ON DELETE       |
|--------------|---------------|--------------|-----------------|-----------------|
| `categories` | `items`       | 1 : N        | `category_id`   | `RESTRICT`      |
| `carts`      | `cart_items`  | 1 : N        | `cart_id`       | `CASCADE`       |
| `items`      | `cart_items`  | 1 : N        | `item_id`       | `RESTRICT`      |
| `orders`     | `order_items` | 1 : N        | `order_id`      | `CASCADE`       |
| `items`      | `order_items` | 1 : N (opt.) | `item_id`       | `SET NULL`      |

> **Nota:** `order_items.item_id` é nullable — se um produto for removido do cardápio, o histórico de pedidos permanece intacto graças ao snapshot dos campos `item_name`, `unit_price` e `subtotal`.

---

## 5. Notas de Implementação

- **Autenticação JWT:** a tabela `users` é a única fonte de identidade do back-office. O token JWT deve carregar `{ sub: user.id, role: user.role }` com expiração configurável via variável de ambiente.
- **Carrinho anônimo:** o cliente não precisa ter conta; o carrinho é identificado pelo `session_token` (UUID v4) guardado em cookie/localStorage no front-end.
- **Snapshot de preços:** `cart_items.unit_price` e `order_items.unit_price` sempre gravam o preço no momento da ação — isso evita divergências históricas caso o preço de um `item` seja alterado.
- **Número do pedido:** `order_number` deve ser gerado na camada de aplicação (ex: `ORD-` + zero-padded auto-increment) para ser legível por humanos.
- **Soft delete:** considere adicionar `deleted_at DATETIME NULL` em `items` e `categories` em vez de deletar fisicamente registros referenciados.
