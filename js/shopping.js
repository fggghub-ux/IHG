(function () {
    const durableStorage = window.u2LegacyStorageFacade,
        count = 8000,
        count_3 = 16000;
    function handleAction_4(value_10) {
        const replace_11 = String(value_10 == null ? '' : value_10)
                .replace(/[，,\s]/g, '')
                .replace(/[^\d.-]/g, ''),
            float = Number.parseFloat(replace_11);
        return Number.isFinite(float) && float >= 0 ? float : 0;
    }
    function handleAction_5(value_12 = 'shop') {
        if (window.crypto && typeof window.crypto.randomUUID === 'function')
            return value_12 + '-' + window.crypto.randomUUID();
        return value_12 + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
    }
    function handleAction_6(value_13) {
        return String(value_13 == null ? '' : value_13)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    class ShoppingApp {
        constructor() {
            this.view = document.getElementById('shopping-view');
            this.panelsWrap = document.getElementById('shopping-panels');
            this.indicator = document.getElementById('shopping-nav-indicator');
            this.panelsWidth = 0;
            this.closeBtn = document.getElementById('shopping-close-btn');
            this.tabs = ['food', 'mall', 'cart', 'me'];
            this.currentTab = 'food';
            this.hasSelectedTab = false;
            this.scrollTimer = null;
            this.ordersRefreshTimer = null;
            this.cart = this.loadCart();
            this.detailSheet = document.getElementById('shopping-detail-sheet');
            this.detailMedia = document.getElementById('shopping-detail-media');
            this.detailName = document.getElementById('shopping-detail-name');
            this.detailPrice = document.getElementById('shopping-detail-price');
            this.detailDesc = document.getElementById('shopping-detail-desc');
            this.addToCartBtn = document.getElementById('shopping-add-to-cart-btn');
            this.foodDetailSheet = document.getElementById('shopping-food-detail-sheet');
            this.foodDetailMedia = document.getElementById('shopping-food-detail-media');
            this.foodDetailName = document.getElementById('shopping-food-detail-name');
            this.foodDetailPrice = document.getElementById('shopping-food-detail-price');
            this.foodDetailDesc = document.getElementById('shopping-food-detail-desc');
            this.foodBottomPrice = document.getElementById('shopping-food-bottom-price');
            this.foodCloseBtn = document.getElementById('shopping-food-close-btn');
            this.addFoodToCartBtn = document.getElementById('shopping-food-add-to-cart-btn');
            this.currentProduct = null;
            this.cartEmptyState = document.getElementById('shopping-cart-empty-state');
            this.cartContent = document.getElementById('shopping-cart-content');
            this.cartList = document.getElementById('shopping-cart-list');
            this.cartSubtotal = document.getElementById('shopping-cart-subtotal');
            this.cartTotal = document.getElementById('shopping-cart-total');
            this.checkoutBtn = document.getElementById('shopping-checkout-btn');
            this.checkoutSheet = document.getElementById('shopping-checkout-sheet');
            this.payDesc = document.getElementById('shopping-checkout-pay-desc');
            this.paySelectBtn = document.getElementById('shopping-checkout-pay-select');
            this.friendDesc = document.getElementById('shopping-checkout-friend-desc');
            this.friendSelectBtn = document.getElementById('shopping-checkout-friend-select');
            this.confirmPaymentBtn = document.getElementById('shopping-confirm-payment-btn');
            this.paymentRadios = document.querySelectorAll('input[name="shopping-payment-method"]');
            this.cardSelectionModal = document.getElementById('shopping-card-selection-modal');
            this.cardList = document.getElementById('shopping-card-list');
            this.cardBalance = document.getElementById('shopping-card-selection-balance');
            this.charSelectionModal = document.getElementById('shopping-char-selection-modal');
            this.charList = document.getElementById('shopping-char-list');
            this.ordersBtn = document.getElementById('shopping-orders-btn');
            this.ordersSheet = document.getElementById('shopping-orders-sheet');
            this.ordersList = document.getElementById('shopping-orders-list');
            this.orders = this.loadOrders();
            this.selectedCard = null;
            this.selectedFriend = null;
            this.giftOrdersInFlight = new Set();
            if (!this.view || !this.panelsWrap) return;
            this.navItems = Array.from(this.view.querySelectorAll('.shopping-nav-item'));
            this.panels = Array.from(this.view.querySelectorAll('.shopping-panel'));
            this.settingsBtn = document.getElementById('shopping-settings-btn');
            this.settingsSheet = document.getElementById('shopping-settings-sheet');
            this.searchBtn = document.getElementById('shopping-search-btn');
            this.searchSheet = document.getElementById('shopping-search-sheet');
            this.searchInput = document.getElementById('shopping-search-input');
            this.searchCountInput = document.getElementById('shopping-search-count');
            for (const [field, id] of Object.entries({
                manualAddBtn: 'shopping-manual-add-btn',
                manualAddModal: 'shopping-manual-add-modal',
                manualAddForm: 'shopping-manual-add-form',
                manualNameInput: 'shopping-manual-name',
                manualPriceInput: 'shopping-manual-price',
                manualDescInput: 'shopping-manual-desc',
            }))
                this[field] = document.getElementById(id);
            this.manualTargetTab = 'food';
            this.searchConfirmBtn = document.getElementById('shopping-search-confirm-btn');
            this.bindWbBtn = document.getElementById('shopping-bind-wb-btn');
            this.boundWbName = document.getElementById('shopping-bound-wb-name');
            this.clearGeneratedBtn = document.getElementById('shopping-clear-generated-btn');
            this.foodListContainer = document.getElementById('shopping-food-list-container');
            this.productListContainer = document.getElementById('shopping-product-grid-container');
            this.profileAvatar = document.getElementById('shopping-profile-avatar');
            this.profileAvatarImg = document.getElementById('shopping-profile-avatar-img');
            this.profileAvatarIcon = document.getElementById('shopping-profile-avatar-icon');
            this.profileName = document.getElementById('shopping-profile-name');
            this.updateBoundWbDisplay();
            this.syncProfile();
            this.bindEvents();
            this.switchTab('food', {
                scroll: false,
            });
            this.renderCart();
            this.initializeStaticProducts();
            for (const id of ['shopping-delete-product-btn','shopping-food-delete-product-btn']) {
                const trigger = document.getElementById(id);
                trigger?.addEventListener('click', () => this.deleteCurrentProduct());
                trigger?.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        trigger.click();
                    }
                });
            }
            this.loadGeneratedProducts();
            this.loadManualProducts();
        }
        ["initializeStaticProducts"]() {
          let itemValue8 = [];
          try {
            const itemValue9 = durableStorage.getItem("shopping_deleted_static"),
              itemValue10 = itemValue9 ? JSON.parse(itemValue9) : [];
            if (Array.isArray(itemValue10)) itemValue8 = itemValue10;
          } catch (itemValue11) {
            console.error("Failed to load deleted static products", itemValue11);
          }
          for (const [itemValue12, itemValue13, itemValue14] of [["food", this.foodListContainer, ".shopping-food-card"], ["mall", this.productListContainer, ".shopping-product-card"]]) {
            itemValue13?.querySelectorAll(itemValue14).forEach((itemValue15, itemValue16) => {
              itemValue15.dataset.shoppingSource = "static", itemValue15.dataset.shoppingIndex = String(itemValue16);
              const itemValue17 = itemValue15.dataset.shoppingStaticId || itemValue12 + ":" + itemValue16;
              if (itemValue8.includes(itemValue17) || itemValue8.includes(itemValue12 + ":" + itemValue16)) itemValue15.remove();
            });
          }
        }
        ["deleteCurrentProduct"]() {
          const card = this.currentProductCard,
            source = card?.dataset.shoppingSource,
            index = Number(card?.dataset.shoppingIndex),
            tab = card?.classList.contains("shopping-food-card") ? "food" : "mall";
          if (!card || !["static", "generated", "manual"].includes(source) || !Number.isInteger(index) || index < 0) return false;
          if (!window.confirm("确定删除「" + (this.currentProduct?.name || "该商品") + "」吗？购物车和已有订单不会受到影响。")) return false;
          try {
            if (source === "static") {
              const itemValue18 = "shopping_deleted_static",
                itemValue19 = durableStorage.getItem(itemValue18),
                itemValue20 = itemValue19 ? JSON.parse(itemValue19) : [],
                deleted = Array.isArray(itemValue20) ? itemValue20 : [],
                staticId = card.dataset.shoppingStaticId || tab + ":" + index;
              if (!deleted.includes(staticId)) deleted.push(staticId);
              durableStorage.setItem(itemValue18, JSON.stringify(deleted));
            } else {
              const itemValue21 = "shopping_" + source + "_" + tab,
                itemValue22 = durableStorage.getItem(itemValue21),
                products = itemValue22 ? JSON.parse(itemValue22) : null;
              if (!Array.isArray(products) || index >= products.length) throw new Error("商品记录不存在");
              if (String(products[index]?.name || "") !== String(this.currentProduct?.name || "")) throw new Error("商品记录已变化");
              products.splice(index, 1), durableStorage.setItem(itemValue21, JSON.stringify(products));
            }
          } catch (itemValue23) {
            return console.error("Failed to delete product", itemValue23), window.showToast ? window.showToast("删除失败，请重试") : alert("删除失败，请重试"), false;
          }
          card.remove();
          if (source !== "static") {
            const itemValue24 = tab === "food" ? this.foodListContainer : this.productListContainer;
            itemValue24?.querySelectorAll("[data-shopping-source=\"" + source + "\"]").forEach(itemValue25 => {
              const itemValue26 = Number(itemValue25.dataset.shoppingIndex);
              if (itemValue26 > index) itemValue25.dataset.shoppingIndex = String(itemValue26 - 1);
            });
          }
          return this.closeDetail(), this.currentProduct = null, this.currentProductCard = null, window.showToast?.("商品已删除"), true;
        }
        loadManualProducts() {
            for (const tab of ['food', 'mall']) {
                try {
                    const products = JSON.parse(
                        durableStorage.getItem('shopping_manual_' + tab) || '[]',
                    );
                    if (Array.isArray(products)) this.renderProductCards(products, tab, 'manual');
                } catch (error) {
                    console.error('Failed to load manual products', error);
                }
            }
        }
        openManualAdd() {
            if (!['food', 'mall'].includes(this.currentTab) || !this.manualAddModal) return;
            this.manualTargetTab = this.currentTab;
            this.manualAddForm?.reset();
            document.getElementById('shopping-manual-add-title').textContent =
                this.manualTargetTab === 'food' ? 'ADD · FOOD' : 'ADD · MALL';
            this.manualAddModal.classList.add('active');
            this.manualNameInput?.focus();
        }
        closeManualAdd() {
            this.manualAddModal?.classList.remove('active');
            this.manualAddBtn?.focus();
        }
        handleManualAdd() {
            const name = this.manualNameInput?.value.trim() || '',
                price = this.manualPriceInput?.value.trim() || '',
                desc = this.manualDescInput?.value.trim() || '';
            if (!name || !/^\d+(?:\.\d{1,2})?$/.test(price) || !Number.isFinite(Number(price))) {
                window.showToast?.('请填写商品名称和有效价格');
                return false;
            }
            const tab = this.manualTargetTab;
            if (!['food', 'mall'].includes(tab)) return false;
            const product = {
                name,
                price: '$' + Number(price).toFixed(2),
                desc,
                iconClass: tab === 'food' ? 'fa-utensils' : 'fa-box',
                bgGrad:
                    tab === 'food'
                        ? 'linear-gradient(135deg, #c69b77, #81614d)'
                        : 'linear-gradient(135deg, #979ba5, #525660)',
                tags: [],
            };
            try {
                const key = 'shopping_manual_' + tab,
                    stored = JSON.parse(durableStorage.getItem(key) || '[]');
                durableStorage.setItem(
                    key,
                    JSON.stringify([...(Array.isArray(stored) ? stored : []), product]),
                );
            } catch (error) {
                console.error('Failed to save manual product', error);
                window.showToast?.('保存商品失败');
                return false;
            }
            this.renderProductCards([product], tab, 'manual');
            this.closeManualAdd();
            window.showToast?.('商品已添加');
            return true;
        }
        ['clearGeneratedProducts']() {
            const confirm_17 = window.confirm('Are you sure you want to clear all items?');
            if (!confirm_17) return false;
            return (
                durableStorage.removeItem('shopping_generated_food'),
                durableStorage.removeItem('shopping_generated_mall'),
                this.foodListContainer
                    ?.querySelectorAll('[data-shopping-generated="true"]')
                    .forEach((value_18) => value_18.remove()),
                this.productListContainer
                    ?.querySelectorAll('[data-shopping-generated="true"]')
                    .forEach((value_19) => value_19.remove()),
                window.showToast
                    ? window.showToast('Generated items cleared')
                    : alert('Generated items cleared'),
                true
            );
        }

        ['syncProfile']() {
            const contact = window.getUserState ? window.getUserState() : window.userState || {},
                textContent_4 = String(contact?.name || '').trim() || 'User',
                src_2 = String(contact?.avatarUrl || contact?.avatar || '').trim();
            if (this.profileName) this.profileName.textContent = textContent_4;
            this.profileAvatarImg &&
                this.profileAvatarIcon &&
                (src_2
                    ? ((this.profileAvatarImg.src = src_2),
                      (this.profileAvatarImg.style.display = 'block'),
                      (this.profileAvatarIcon.style.display = 'none'))
                    : (this.profileAvatarImg.removeAttribute('src'),
                      (this.profileAvatarImg.style.display = 'none'),
                      (this.profileAvatarIcon.style.display = 'flex')));
        }

        ['normalizeOrders'](items_154) {
            if (!Array.isArray(items_154)) return [];
            const items_155 = [];
            return (
                items_154.forEach((message_156) => {
                    if (!message_156 || typeof message_156 !== 'object') return;
                    const items_157 = Array.isArray(message_156.items) ? message_156.items : [],
                        batchId_2 = String(
                            message_156.batchId || message_156.id || handleAction_5('checkout'),
                        ),
                        timestamp_2 = Number(message_156.timestamp || message_156.id) || Date.now();
                    items_157.forEach((value_160, value_161) => {
                        if (!value_160 || typeof value_160 !== 'object') return;
                        const handleAction_4_162 = handleAction_4(
                                value_160.price || value_160.priceVal,
                            ),
                            options_163 = {
                                ...value_160,
                                priceVal: handleAction_4_162,
                            },
                            value_164 = items_157.length === 1;
                        items_155.push({
                            ...message_156,
                            id: value_164
                                ? String(message_156.id || batchId_2 + '-item-1')
                                : batchId_2 + '-item-' + (value_161 + 1),
                            batchId: batchId_2,
                            timestamp: timestamp_2,
                            items: [options_163],
                            itemTotal: handleAction_4_162,
                            total: handleAction_4_162,
                            legacyPaidTotal:
                                message_156.legacyPaidTotal ??
                                (items_157.length > 1
                                    ? Number(message_156.total) || null
                                    : undefined),
                        });
                    });
                }),
                items_155
            );
        }

        ['createOrdersFromCart'](method_3, status_2 = '已付款') {
            const batchId_3 = handleAction_5('checkout'),
                timestamp_3 = Date.now();
            return this.cart.map((value_169, value_170) => {
                const options_171 = {
                    ...value_169,
                    priceVal: handleAction_4(value_169.price || value_169.priceVal),
                };
                return {
                    id: batchId_3 + '-item-' + (value_170 + 1),
                    batchId: batchId_3,
                    timestamp: timestamp_3,
                    date: new Date(timestamp_3).toLocaleString(),
                    items: [options_171],
                    itemTotal: options_171.priceVal,
                    total: options_171.priceVal,
                    status: status_2,
                    method: method_3,
                };
            });
        }

        loadGeneratedProducts() {
            try {
                const savedFood = durableStorage.getItem('shopping_generated_food');
                if (savedFood) {
                    const foodData = JSON.parse(savedFood);
                    this.renderProductCards(foodData, 'food');
                }
                const savedMall = durableStorage.getItem('shopping_generated_mall');
                if (savedMall) {
                    const mallData = JSON.parse(savedMall);
                    this.renderProductCards(mallData, 'mall');
                }
            } catch (e) {
                console.error('Failed to load generated products', e);
            }
        }

        getAvailableWorldBooks() {
            if (typeof window.getWorldBooks === 'function') {
                return window.getWorldBooks() || [];
            }

            const globalDataStr = durableStorage.getItem('app_global_data');
            if (globalDataStr) {
                try {
                    const globalData = JSON.parse(globalDataStr);
                    return globalData?.worldBooks?.books || [];
                } catch (e) {}
            }

            return [];
        }

        getBoundWorldBookIds() {
            let ids = [];
            const savedIds = durableStorage.getItem('shopping_bound_wb_ids');
            if (savedIds) {
                try {
                    const parsedIds = JSON.parse(savedIds);
                    if (Array.isArray(parsedIds)) ids = parsedIds;
                } catch (e) {}
            }

            const legacyId = durableStorage.getItem('shopping_bound_wb_id');
            if (legacyId && !ids.map(String).includes(String(legacyId))) {
                ids.unshift(legacyId);
            }

            return ids
                .map((id) => String(id))
                .filter((id, index, allIds) => id && allIds.indexOf(id) === index);
        }

        saveBoundWorldBookIds(ids = []) {
            const nextIds = (Array.isArray(ids) ? ids : [])
                .map((id) => String(id))
                .filter((id, index, allIds) => id && allIds.indexOf(id) === index);

            if (nextIds.length > 0) {
                durableStorage.setItem('shopping_bound_wb_ids', JSON.stringify(nextIds));
                durableStorage.setItem('shopping_bound_wb_id', nextIds[0]);
            } else {
                durableStorage.removeItem('shopping_bound_wb_ids');
                durableStorage.removeItem('shopping_bound_wb_id');
            }
        }

        updateBoundWbDisplay() {
            if (!this.boundWbName) return;
            const boundIds = this.getBoundWorldBookIds();
            if (boundIds.length === 0) {
                this.boundWbName.textContent = 'Not mounted';
                return;
            }

            const books = this.getAvailableWorldBooks();
            const boundBooks = boundIds
                .map((id) => books.find((book) => String(book.id) === String(id)))
                .filter((book) => book && !book.isGlobal);

            if (boundBooks.length === 1) {
                this.boundWbName.textContent = boundBooks[0].name || '未命名世界书';
            } else if (boundBooks.length > 1) {
                this.boundWbName.textContent = `已挂载 ${boundBooks.length} 本`;
            } else {
                this.boundWbName.textContent = 'Not mounted';
            }
        }

        ['bindEvents']() {
            this.manualAddBtn?.addEventListener('click', () => this.openManualAdd());
            this.manualAddForm?.addEventListener('submit', (event) => {
                event.preventDefault();
                this.handleManualAdd();
            });
            document
                .getElementById('shopping-manual-add-close')
                ?.addEventListener('click', () => this.closeManualAdd());
            this.manualAddModal?.addEventListener('click', (event) => {
                if (event.target === this.manualAddModal) this.closeManualAdd();
            });
            this.manualAddModal?.addEventListener('keydown', (event) => {
                if (event.key === 'Escape') this.closeManualAdd();
            });
            this.closeBtn?.addEventListener('click', () => this.close());
            this.foodCloseBtn?.addEventListener('click', () => this.closeDetail());
            this.settingsBtn &&
                this.settingsBtn.addEventListener('click', () => {
                    this.updateBoundWbDisplay();
                    this.settingsSheet?.classList.add('active');
                });
            this.bindWbBtn &&
                this.bindWbBtn.addEventListener('click', () => {
                    if (typeof window.renderWorldBookSelector === 'function')
                        window.renderWorldBookSelector(
                            this.getBoundWorldBookIds(),
                            (selectedIds) => {
                                this.saveBoundWorldBookIds(selectedIds);
                                this.updateBoundWbDisplay();
                            },
                        );
                    else
                        window.wbManager &&
                            window.wbManager.showWorldBookPicker &&
                            window.wbManager.showWorldBookPicker((selectedBook) => {
                                this.saveBoundWorldBookIds(selectedBook ? [selectedBook.id] : []);
                                this.updateBoundWbDisplay();
                            });
                });
            this.clearGeneratedBtn?.addEventListener('click', () => {
                this.clearGeneratedProducts() && this.settingsSheet?.classList.remove('active');
            });
            this.searchBtn &&
                this.searchBtn.addEventListener('click', () => {
                    if (this.searchInput) this.searchInput.value = '';
                    this.searchSheet?.classList.add('active');
                });
            this.searchConfirmBtn &&
                this.searchConfirmBtn.addEventListener('click', () => {
                    this.handleGenerateProducts();
                });
            [this.settingsSheet, this.searchSheet, this.ordersSheet].forEach((element) => {
                element &&
                    element.addEventListener('click', (event) => {
                        if (event.target === element) {
                            element.classList.remove('active');
                            if (element === this.ordersSheet) this.stopOrdersRefresh();
                        }
                    });
            });
            window.addEventListener('user-state-updated', () => this.syncProfile());
            window.addEventListener('avatar-updated', () => this.syncProfile());
            const reviewsTrigger = document.getElementById('shopping-reviews-trigger');
            reviewsTrigger &&
                reviewsTrigger.addEventListener('click', () => {
                    this.currentProduct && this.openAllReviews(this.currentProduct.name, false);
                });
            const foodReviewsTrigger = document.getElementById('shopping-food-reviews-trigger');
            foodReviewsTrigger &&
                foodReviewsTrigger.addEventListener('click', () => {
                    this.currentProduct && this.openAllReviews(this.currentProduct.name, true);
                });
            const shoppingMallQaTriggerElement = document.getElementById(
                'shopping-mall-qa-trigger',
            );
            shoppingMallQaTriggerElement &&
                shoppingMallQaTriggerElement.addEventListener('click', () => {
                    const qaSheet = document.getElementById('shopping-qa-sheet');
                    qaSheet && qaSheet.classList.add('active');
                });
            const shoppingQaSheetElement = document.getElementById('shopping-qa-sheet');
            shoppingQaSheetElement &&
                shoppingQaSheetElement.addEventListener('click', (event_45) => {
                    event_45.target === shoppingQaSheetElement &&
                        shoppingQaSheetElement.classList.remove('active');
                });
            const shoppingAllReviewsSheetElement = document.getElementById(
                'shopping-all-reviews-sheet',
            );
            shoppingAllReviewsSheetElement &&
                shoppingAllReviewsSheetElement.addEventListener('click', (event_46) => {
                    event_46.target === shoppingAllReviewsSheetElement &&
                        shoppingAllReviewsSheetElement.classList.remove('active');
                });
            this.navItems.forEach((item_2) => {
                item_2.addEventListener('click', () => {
                    this.switchTab(item_2.dataset.tab || 'food');
                });
            });
            const measurePanels = () => { this.panelsWidth = this.panelsWrap.clientWidth; };
            if (window.ResizeObserver) new ResizeObserver(measurePanels).observe(this.panelsWrap);
            else {
                requestAnimationFrame(measurePanels);
                window.addEventListener('resize', () => requestAnimationFrame(measurePanels));
            }
            const handlePanelsWrapScrollend = () => {
                if (!this.panelsWidth) return;
                const width_2 = this.panelsWidth,
                    index_4 = Math.round(this.panelsWrap.scrollLeft / width_2),
                    tab_2 = this.tabs[Math.max(0, Math.min(this.tabs.length - 1, index_4))];
                this.switchTab(tab_2, {
                    scroll: false,
                });
            };
            'onscrollend' in this.panelsWrap
                ? this.panelsWrap.addEventListener('scrollend', handlePanelsWrapScrollend, {
                      passive: true,
                  })
                : this.panelsWrap.addEventListener(
                      'scroll',
                      () => {
                          window.clearTimeout(this.scrollTimer);
                          this.scrollTimer = window.setTimeout(handlePanelsWrapScrollend, 120);
                      },
                      {
                          passive: true,
                      },
                  );
            this.bindProductClicks();
            this.addToCartBtn &&
                this.addToCartBtn.addEventListener('click', () => {
                    if (this.currentProduct) {
                        this.addToCart(this.currentProduct);
                        this.closeDetail();
                        const originalText = this.addToCartBtn.textContent;
                        this.addToCartBtn.textContent = '已添加!';
                        setTimeout(() => {
                            if (this.addToCartBtn) this.addToCartBtn.textContent = originalText;
                        }, 1000);
                    }
                });
            this.addFoodToCartBtn &&
                this.addFoodToCartBtn.addEventListener('click', () => {
                    if (this.currentProduct) {
                        this.addToCart(this.currentProduct);
                        this.closeDetail();
                        const originalText_2 = this.addFoodToCartBtn.textContent;
                        this.addFoodToCartBtn.textContent = '已添加!';
                        setTimeout(() => {
                            if (this.addFoodToCartBtn)
                                this.addFoodToCartBtn.textContent = originalText_2;
                        }, 1000);
                    }
                });
            this.checkoutBtn &&
                this.checkoutBtn.addEventListener('click', async () => {
                    if (this.cart.length === 0) return;
                    await this.initCheckout();
                    this.checkoutSheet?.classList.add('active');
                });
            this.paySelectBtn &&
                this.paySelectBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const payRadio = document.querySelector(
                        'input[name="shopping-payment-method"][value="pay"]',
                    );
                    if (payRadio) payRadio.checked = true;
                    this.openCardSelection();
                });
            this.friendSelectBtn &&
                this.friendSelectBtn.addEventListener('click', (e_3) => {
                    e_3.preventDefault();
                    e_3.stopPropagation();
                    const friendRadio = document.querySelector(
                        'input[name="shopping-payment-method"][value="friend"]',
                    );
                    if (friendRadio) friendRadio.checked = true;
                    this.openCharSelection();
                });
            this.confirmPaymentBtn &&
                this.confirmPaymentBtn.addEventListener('click', () => {
                    this.processPayment();
                });
            this.ordersBtn &&
                this.ordersBtn.addEventListener('click', () => {
                    this.renderOrders();
                    this.ordersSheet?.classList.add('active');
                    this.startOrdersRefresh();
                });
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) this.stopOrdersRefresh();
                else {
                    if (this.ordersSheet?.classList.contains('active')) this.startOrdersRefresh();
                }
            });
        }
        ['stopOrdersRefresh']() {
            if (this.ordersRefreshTimer) clearTimeout(this.ordersRefreshTimer);
            this.ordersRefreshTimer = null;
        }
        ['updateOrderProgress'](
            order,
            element_61,
            value_62 = Math.max(0, Date.now() - Number(order.timestamp || 0)),
        ) {
            if (!element_61) return;
            const isFood_2 = order.items.some((i) => i.isFood),
                cColor = isFood_2 ? 'var(--shop-accent, #a97642)' : '#111111',
                fColor = 'var(--shop-green, #476c5a)',
                value_66 = value_62 >= count_3 ? 3 : value_62 >= count ? 2 : 1,
                from_67 = Array.from(element_61.querySelectorAll('.shopping-order-icon-wrap')),
                from_68 = Array.from(element_61.querySelectorAll('.shopping-order-node-text'));
            from_67.forEach((element_71, value_72) => {
                const value_73 = value_72 < value_66,
                    value_74 = value_72 === 2 && value_66 === 3;
                element_71.style.background = value_73 ? (value_74 ? fColor : cColor) : '#f2f2f7';
                element_71.style.animation = 'none';
                const iElement = element_71.querySelector('i');
                if (iElement) iElement.style.color = value_73 ? '#fff' : '#c7c7cc';
                from_68[value_72] &&
                    ((from_68[value_72].style.color = value_73 ? '#111' : '#8e8e93'),
                    (from_68[value_72].style.fontWeight = value_73 ? '700' : '600'));
            });
            const reviewsContainerList = element_61.querySelector('.shopping-order-fill');
            if (!reviewsContainerList) return;
            reviewsContainerList.style.background = value_66 === 3 ? fColor : cColor;
            if (reviewsContainerList.dataset.progressStarted === 'true') return;
            const min_69 = Math.min(1, value_62 / count_3);
            reviewsContainerList.style.transition = 'none';
            reviewsContainerList.style.transform = 'scaleX(' + min_69 + ')';
            reviewsContainerList.dataset.progressStarted = 'true';
            min_69 < 1 &&
                window.requestAnimationFrame(() => {
                    if (!reviewsContainerList.isConnected) return;
                    reviewsContainerList.style.transition =
                        'transform ' +
                        Math.max(0, count_3 - value_62) +
                        'ms linear, background 0.3s ease';
                    reviewsContainerList.style.transform = 'scaleX(1)';
                });
        }
        ['startOrdersRefresh']() {
            this.stopOrdersRefresh();
            if (!this.ordersSheet?.classList.contains('active') || document.hidden) return;
            const now_54 = Date.now();
            let value_55 = Infinity;
            this.orders.forEach((message_56) => {
                const max_57 = Math.max(0, now_54 - Number(message_56.timestamp || 0)),
                    result_58 = Array.from(this.ordersList?.children || []).find(
                        (value_59) => value_59.dataset.orderId === String(message_56.id),
                    );
                if (result_58) this.updateOrderProgress(message_56, result_58, max_57);
                if (max_57 < count) value_55 = Math.min(value_55, count - max_57);
                else max_57 < count_3 && (value_55 = Math.min(value_55, count_3 - max_57));
            });
            if (!Number.isFinite(value_55)) return;
            this.ordersRefreshTimer = window.setTimeout(
                () => {
                    this.ordersRefreshTimer = null;
                    this.startOrdersRefresh();
                },
                Math.max(16, Math.ceil(value_55) + 16),
            );
        }
        async handleGenerateProducts() {
            if (this.searchConfirmBtn?.disabled) return;
            const quantity = Number(this.searchCountInput?.value ?? 3);
            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
                window.showToast?.('请输入 1 到 10 的生成数量');
                this.searchCountInput?.focus();
                return;
            }
            let userInput = this.searchInput ? this.searchInput.value.trim() : '';

            const targetTab = this.currentTab === 'food' ? 'food' : 'mall';

            // If empty, generate random items based on the current tab
            if (!userInput) {
                userInput =
                    targetTab === 'food'
                        ? '随机生成一些高质量的米其林餐或雪茄吧饮品'
                        : '随机生成一些高品质的奢侈品牌商品或酒';
            }

            if (this.searchConfirmBtn) {
                this.searchConfirmBtn.innerHTML =
                    '<i class="fas fa-spinner fa-spin"></i> Generating...';
                this.searchConfirmBtn.disabled = true;
            }

            let systemPrompt = `你现在是一个商品、评价及问答生成器。根据用户的输入，恰好生成${quantity}个商品。每个商品生成5-10条用户评价，以及5-10条问答(Q&A)。
当前分类是 ${targetTab === 'food' ? 'Food(米其林餐)' : 'Mall(奢侈品牌商品)'}。

**关键要求**：
1. **评价(Reviews)**：必须非常真实、接地气，包含好评、中评甚至差评。语气要幽默、调侃或者夸张（比如：“全球住了七家安缦，纽约这家的餐厅终于没让我失望。怀石料理做得很有水准，空间设计也是一贯的安缦极简风，呼吸都变慢了。”、“作为在东京吃过银座级别omakase的人，Mase确实能打，但说实话同等价位在东京能吃两顿。纽约溢价太狠了。”）。
2. **问答(Q&A)**：这是买家向已经买过的买家提问的板块（类似淘宝的“问大家”）。回答者**绝对不要**像官方客服，而是真实的、充满个性的普通买家。回答可以很搞笑、无厘头、甚至带点互坑的成分（比如 Q：“真的需要配货才能买到吗？配货比例大概多少？” A：“我的经验是1:1.5到1.2不等，看你和SA的关系。有人说直接走进去就买到了，我只能说投胎是门技术活。” 或 Q：“日常戴会不会太夸张了？” A：“看款式，基础款其实挺低调，密镶钻那款确实闪。但姐妹，花了十几万买的东西不就是为了让人看到吗？”）。

\n\n`;

            // Append World Book context if bound
            const allBooks = this.getAvailableWorldBooks();
            const globalIds = new Set(
                allBooks.filter((book) => book?.isGlobal).map((book) => String(book.id)),
            );
            const boundIds = this.getBoundWorldBookIds().filter((id) => !globalIds.has(String(id)));
            if (boundIds.length > 0 && window.wbManager) {
                const bookContexts = [];
                for (const boundId of boundIds) {
                    const bookCtx = await window.wbManager.getBookContextString(boundId);
                    if (bookCtx) bookContexts.push(bookCtx);
                }
                if (bookContexts.length > 0) {
                    systemPrompt += `[当前挂载的世界书上下文]\n${bookContexts.join('\n\n')}\n\n参考以上世界书设定生成契合世界观的商品，评价和问答也可以带入世界观中的梗。\n\n`;
                }
            }

            const globalContext =
                typeof window.getGlobalWorldBookContextByPosition === 'function'
                    ? ['system_depth', 'before_role', 'after_role']
                          .map((position) =>
                              window.getGlobalWorldBookContextByPosition(position, userInput, {
                                  includeBuiltin: false,
                              }),
                          )
                          .filter(Boolean)
                          .join('\n\n')
                    : '';
            if (globalContext) systemPrompt += `[全局世界书上下文]\n${globalContext}\n\n`;
            systemPrompt += `输出必须为纯 JSON 数组格式，不要任何多余文本或 markdown 标签。格式：字符串内如需强调词语、菜名、品牌名或俚语，一律使用单引号 ' 包裹（例如 the 'wagyu' course），禁止在字符串内使用双引号 " ，否则破坏 JSON 结构导致解析失败。tags 数组长度严格为2。格式要求：\n

[
  {
    "name": "Product name",
    "price": "Product price(including $ symbol，e.g. $2200)",
    "desc": "Short product description",
    "iconClass": "fontawesome icon class name(e.g. fa-utensils)",
    "bgGrad": "CSS渐变背景(例如 linear-gradient(135deg, #0A1128 0%, #C41E5C 100%) 色调需偏向高端品牌)",
    "tags": ["Tag 1", "Tag 2"],
    "reviews": [
      { "user": "User A", "text": "Review content", "rating": 5 },
      { "user": "User B", "text": "Review content", "rating": 4 }
    ],
    "qa": [
      { "q": "Question 1", "a": "Answer 1" },
      { "q": "Question 2", "a": "Answer 2" }
    ]
  }
]`;

            try {
                const apiConfig =
                    typeof window.getApiConfig === 'function'
                        ? window.getApiConfig()
                        : window.apiConfig || {};
                if (!apiConfig || !apiConfig.endpoint || !apiConfig.apiKey) {
                    throw new Error('请先在系统设置中配置 API');
                }

                const endpoint = window.u2Api.resolveChatCompletionsEndpoint(apiConfig.endpoint);

                const response = await fetch(endpoint, {
                    u2ApiTrace: { service: "text", source: "购物", purpose: "生成商品" },
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${apiConfig.apiKey}`,
                    },
                    body: JSON.stringify({
                        model: apiConfig.model || 'gpt-3.5-turbo',
                        messages: [
                            { role: 'system', content: systemPrompt },
                            { role: 'user', content: userInput },
                        ],
                        temperature: parseFloat(apiConfig.temperature) || 0.8,
                    }),
                });

                if (!response.ok) {
                    throw new Error(`API 请求失败: ${response.status} ${response.statusText}`);
                }

                const data = await response.json();
                const choice = data.choices && data.choices[0];
                const responseText = choice && choice.message ? choice.message.content : '';

                let jsonText = responseText || '';

                // Clean up possible markdown wrappers
                if (jsonText.startsWith('```')) {
                    jsonText = jsonText
                        .replace(/```json/g, '')
                        .replace(/```/g, '')
                        .trim();
                }

                let productsData = null;
                try {
                    productsData = JSON.parse(jsonText);
                } catch (e) {
                    // Try to extract array if parsing fails
                    const startIdx = jsonText.indexOf('[');
                    const endIdx = jsonText.lastIndexOf(']');
                    if (startIdx !== -1 && endIdx !== -1) {
                        productsData = JSON.parse(jsonText.substring(startIdx, endIdx + 1));
                    } else {
                        throw new Error('JSON 解析失败');
                    }
                }

                if (!Array.isArray(productsData) || productsData.length === 0) {
                    throw new Error('生成数据为空');
                }

                if (productsData.length < quantity)
                    throw new Error(
                        `生成数量不足：需要 ${quantity} 个，实际 ${productsData.length} 个`,
                    );
                productsData = productsData.slice(0, quantity);
                this.injectGeneratedProducts(productsData, targetTab);

                if (this.searchSheet) this.searchSheet.classList.remove('active');
                if (this.searchInput) this.searchInput.value = '';
            } catch (e) {
                console.error('Generate error:', e);
                window.showToast
                    ? window.showToast('生成失败: ' + e.message)
                    : alert('生成失败: ' + e.message);
            } finally {
                if (this.searchConfirmBtn) {
                    this.searchConfirmBtn.innerHTML = '<i class="fas fa-magic"></i> Generate';
                    this.searchConfirmBtn.disabled = false;
                }
            }
        }

        renderProductCards(productsData, targetTab, source = 'generated') {
            let container = null;
            if (targetTab === 'food') container = this.foodListContainer;
            if (targetTab === 'mall') container = this.productListContainer;

            if (!container) return;

            const startIndex = container.querySelectorAll('[data-shopping-source="' + source + '"]').length;
            productsData.forEach((p, index) => {
                const article = document.createElement('article');
                article.dataset.shoppingSource = source;
                article.dataset.shoppingIndex = String(startIndex + index);
                if (source === 'manual') article.dataset.shoppingManual = 'true';
                else article.dataset.shoppingGenerated = 'true';

                // Set rating randomly if not provided (for tags)
                const rndRating = (Math.random() * (5.0 - 4.0) + 4.0).toFixed(1);

                if (targetTab === 'food') {
                    article.className = 'shopping-food-card';
                    let tagsHtml = (p.tags || ['30 min', rndRating])
                        .map((t) => `<span>${t}</span>`)
                        .join('');

                    article.innerHTML = `
                        <div class="shopping-food-media" style="background: ${p.bgGrad || '#f2f2f7'}"><i class="fas ${p.iconClass || 'fa-utensils'}"></i></div>
                        <div class="shopping-food-copy">
                            <div class="shopping-card-topline"><strong>${p.name}</strong><span>${p.price}</span></div>
                            <p>${p.desc}</p>
                            <div class="shopping-tags">${tagsHtml}</div>
                        </div>
                    `;
                } else {
                    article.className = 'shopping-product-card';
                    article.innerHTML = `
                        <div class="shopping-product-media" style="background: ${p.bgGrad || '#f2f2f7'}"><i class="fas ${p.iconClass || 'fa-box'}"></i></div>
                        <strong>${p.name}</strong>
                        <span>${p.price}</span>
                        <span style="display:none;">${p.desc}</span> <!-- Hidden desc to pass to openDetail -->
                    `;
                }

                container.appendChild(article);
            });

            this.bindProductClicks();
        }

        injectGeneratedProducts(productsData, targetTab) {
            this.renderProductCards(productsData, targetTab);

            // Save generated products to localStorage
            try {
                const key =
                    targetTab === 'food' ? 'shopping_generated_food' : 'shopping_generated_mall';
                let saved = [];
                const stored = durableStorage.getItem(key);
                if (stored) saved = JSON.parse(stored);
                saved = saved.concat(productsData);
                durableStorage.setItem(key, JSON.stringify(saved));
            } catch (e) {}

            let commentsObj = {};
            try {
                const stored = durableStorage.getItem('shopping_comments');
                if (stored) commentsObj = JSON.parse(stored);
            } catch (err) {}

            let qaObj = {};
            try {
                const storedQa = durableStorage.getItem('shopping_qa');
                if (storedQa) qaObj = JSON.parse(storedQa);
            } catch (err) {}

            productsData.forEach((p) => {
                // Save comments
                if (p.reviews && Array.isArray(p.reviews)) {
                    // Prepend date if missing
                    const datedReviews = p.reviews.map((r) => ({
                        ...r,
                        date: r.date || new Date().toLocaleDateString(),
                    }));

                    if (commentsObj[p.name]) {
                        commentsObj[p.name] = [...datedReviews, ...commentsObj[p.name]];
                    } else {
                        commentsObj[p.name] = datedReviews;
                    }
                }

                // Save Q&A
                if (p.qa && Array.isArray(p.qa)) {
                    if (qaObj[p.name]) {
                        qaObj[p.name] = [...p.qa, ...qaObj[p.name]];
                    } else {
                        qaObj[p.name] = p.qa;
                    }
                }
            });

            durableStorage.setItem('shopping_comments', JSON.stringify(commentsObj));
            durableStorage.setItem('shopping_qa', JSON.stringify(qaObj));
        }

        bindProductClicks() {
            const products = this.view.querySelectorAll(
                '.shopping-food-card, .shopping-product-card',
            );
            products.forEach((product) => {
                // Prevent multiple bindings
                if (product.hasAttribute('data-bound')) return;
                product.setAttribute('data-bound', 'true');

                product.style.cursor = 'pointer';
                product.addEventListener('click', () => {
                    let name, price, desc;

                    const isFood = product.classList.contains('shopping-food-card');
                    const media = product.querySelector(
                        isFood ? '.shopping-food-media' : '.shopping-product-media',
                    );
                    if (isFood) {
                        name = product.querySelector('strong')?.textContent || 'Food Item';
                        price =
                            product.querySelector('.shopping-card-topline span')?.textContent ||
                            '$0';
                        desc = product.querySelector('p')?.textContent || '';
                    } else {
                        name = product.querySelector('strong')?.textContent || 'Product';
                        price =
                            product.querySelector('span')?.textContent.split('·')[0].trim() || '$0';
                        // For generated mall items, desc is in the hidden span
                        const spans = product.querySelectorAll('span');
                        desc = spans.length > 1 ? spans[1].textContent : '';
                    }

                    const iconHtml = media?.innerHTML || '';
                    const mediaBg = media
                        ? media.style.background || window.getComputedStyle(media).background
                        : '';
                    const mediaImage = media
                        ? window.getComputedStyle(media, '::after').backgroundImage
                        : 'none';
                    this.openDetail({ name, price, desc, iconHtml, mediaBg, mediaImage }, isFood, product);
                });
            });
        }

        async openGiftCharSelection(order, orderIndex) {
            if (!this.charSelectionModal || !this.charList) return;

            const originalTitle = this.charSelectionModal.querySelector(
                '.wb-centered-modal-title',
            ).textContent;
            this.charSelectionModal.querySelector('.wb-centered-modal-title').textContent =
                'Select a friend to gift';

            this.charList.innerHTML = '';

            let friends = [];
            if (window.imStorage && window.imStorage.loadFriends) {
                try {
                    const allFriends = await window.imStorage.loadFriends();
                    friends = allFriends;
                } catch (e) {}
            }

            if (friends.length === 0) {
                this.charList.innerHTML =
                    '<div style="text-align: center; padding: 20px; color: #73706a;">no friends yet</div>';
            } else {
                friends.forEach((friend) => {
                    const el = document.createElement('div');
                    el.style.cssText =
                        'background: rgba(255, 255, 255, 0.82); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; border: 1px solid rgba(17,17,17,0.09); ';

                    const name = friend.name || friend.nickname || 'Unknown Char';
                    let avatarHtml = `<div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(17,17,17,0.06); display: flex; justify-content: center; align-items: center; color: #73706a;"><i class="fas fa-user"></i></div>`;
                    if (friend.avatarUrl || friend.avatar) {
                        avatarHtml = `<img src="${friend.avatarUrl || friend.avatar}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(17,17,17,0.09);">`;
                    }

                    el.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 12px;">
                            ${avatarHtml}
                            <div style="display: flex; flex-direction: column;">
                                <div style="font-size: 15px; font-weight: 700; color: #111;">${name}</div>
                                <div style="font-size: 13px; color: #73706a; max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${friend.signature || ''}</div>
                            </div>
                        </div>
                        <div style="background: #111; color: #fff; padding: 6px 12px; border-radius: 16px; font-size: 13px; font-weight: 600;">Gift</div>
                    `;

                    el.addEventListener('click', () => {
                        this.charSelectionModal.style.display = 'none';
                        this.charSelectionModal.classList.remove('active');
                        this.charSelectionModal.querySelector(
                            '.wb-centered-modal-title',
                        ).textContent = originalTitle;
                        this.openGiftComposer(friend, order, orderIndex);
                    });

                    this.charList.appendChild(el);
                });
            }

            const closeBtn = this.charSelectionModal.querySelector('.wb-centered-modal-close');
            const newCloseBtn = closeBtn.cloneNode(true);
            closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
            newCloseBtn.addEventListener('click', () => {
                this.charSelectionModal.style.display = 'none';
                this.charSelectionModal.classList.remove('active');
                this.charSelectionModal.querySelector('.wb-centered-modal-title').textContent =
                    originalTitle;
            });

            this.charSelectionModal.style.display = 'flex';
            requestAnimationFrame(() => {
                this.charSelectionModal.classList.add('active');
            });
        }

        openGiftComposer(friend, order, orderIndex) {
            document.querySelector('.shopping-gift-compose-overlay')?.remove();
            const overlay = document.createElement('div');
            overlay.className = 'shopping-gift-compose-overlay';
            overlay.innerHTML = `
                <div class="shopping-gift-compose-card" role="dialog" aria-modal="true" aria-label="Gift">
                    <div class="shopping-gift-compose-title">Gift</div>
                    <div class="shopping-gift-compose-label">Description</div>
                    <input class="shopping-gift-compose-input" type="text" maxlength="180" placeholder="e.g. : miss" autocomplete="off">
                    <div class="shopping-gift-compose-actions">
                        <button type="button" class="shopping-gift-compose-cancel">取消</button>
                        <button type="button" class="shopping-gift-compose-submit">发送</button>
                    </div>
                </div>`;
            document.body.appendChild(overlay);
            overlay.style.display = 'flex';
            const input = overlay.querySelector('.shopping-gift-compose-input');
            const close = () => overlay.remove();
            overlay
                .querySelector('.shopping-gift-compose-cancel')
                ?.addEventListener('click', close);
            overlay.addEventListener('click', (event) => {
                if (event.target === overlay) close();
            });
            overlay
                .querySelector('.shopping-gift-compose-submit')
                ?.addEventListener('click', async () => {
                    const submit = overlay.querySelector('.shopping-gift-compose-submit');
                    if (submit.disabled) return;
                    submit.disabled = true;
                    const success = await this.sendGiftMessage(friend, order, input?.value || '');
                    submit.disabled = false;
                    if (!success) return;
                    if (orderIndex !== undefined && this.orders[orderIndex]) {
                        this.orders[orderIndex].gifted = true;
                        this.orders[orderIndex].giftedAt = Date.now();
                        this.orders[orderIndex].giftedToFriendId = String(friend.id);
                        this.orders[orderIndex].giftedToName =
                            friend.name || friend.nickname || 'Unknown Char';
                        this.saveOrders();
                        this.renderOrders();
                    }
                    close();
                });
            requestAnimationFrame(() => input?.focus());
        }

        async sendGiftMessage(friend, order, description = '') {
            const orderId = String(order?.id || '');
            if (!orderId || this.giftOrdersInFlight.has(orderId)) return false;
            this.giftOrdersInFlight.add(orderId);
            try {
                const itemNames = order.items.map((i) => i.name).join(', ');
                const cleanDescription = String(description || '').trim();
                const msgText = `Gift: ${itemNames}\nValue $${order.total.toFixed(2)}${cleanDescription ? `\nDescription: ${cleanDescription}` : ''}`;

                let success = false;
                if (window.imApp && window.imApp.appendFriendMessage) {
                    try {
                        if (window.imApp.ensureFriendMessagesLoaded) {
                            await window.imApp.ensureFriendMessagesLoaded(friend.id);
                        }

                        const newMsg = {
                            role: 'user',
                            shopGift: {
                                orderId,
                                itemName: itemNames,
                                price: Number(order.itemTotal ?? order.total) || 0,
                                paymentMethod: String(order.method || 'Pay'),
                            },
                            type: 'gift',
                            text: msgText,
                            content: msgText,
                            giftName: itemNames,
                            giftValue: Number(order.total) || 0,
                            giftDescription: cleanDescription,
                            giftStatus: 'pending',
                            giftPaymentMethod: order.method || '',
                            timestamp: Date.now(),
                        };

                        success = await window.imApp.appendFriendMessage(friend.id, newMsg, {
                            silent: false,
                        });
                        const giftContextText = `[Gift event] User sent ${itemNames}. Value $${order.total.toFixed(2)}.${cleanDescription ? ` Description: ${cleanDescription}.` : ''} Paid via ${order.method}. 理解礼物描述含义，并根据你的角色人设对她送你的这份礼物做出你真实的反应。。`;
                        const aiMsg = {
                            role: 'system',
                            type: 'text',
                            text: giftContextText,
                            content: giftContextText,
                            timestamp: Date.now() + 1,
                        };
                        await window.imApp.appendFriendMessage(friend.id, aiMsg, {
                            silent: true,
                        });

                        if (
                            window.imData &&
                            window.imData.currentActiveFriend &&
                            String(window.imData.currentActiveFriend.id) === String(friend.id)
                        ) {
                            const activeContainer = document.querySelector(
                                '.active-chat-interface .ins-chat-messages',
                            );
                            if (
                                activeContainer &&
                                window.imChat &&
                                window.imChat.appendMessageToContainer
                            ) {
                                window.imChat.appendMessageToContainer(
                                    window.imData.currentActiveFriend,
                                    activeContainer,
                                    newMsg,
                                );
                            }
                        }
                    } catch (e) {
                        console.error('Failed to append gift message:', e);
                    }
                }

                if (success) {
                    if (window.showToast) window.showToast('Gift sent');
                    else alert('Gift sent successfully.');
                } else {
                    if (window.showToast) window.showToast('赠送失败');
                    else alert('赠送失败');
                }

                return success;
            } finally {
                this.giftOrdersInFlight.delete(orderId);
            }
        }

        ['loadOrders']() {
            try {
                const saved_2 = durableStorage.getItem('shopping_orders');
                if (saved_2) {
                    const result_151 = JSON.parse(saved_2),
                        orders_152 = this.normalizeOrders(result_151);
                    return (
                        JSON.stringify(result_151) !== JSON.stringify(orders_152) &&
                            durableStorage.setItem('shopping_orders', JSON.stringify(orders_152)),
                        orders_152
                    );
                }
            } catch (value_153) {}
            return [];
        }
        saveOrders() {
            durableStorage.setItem('shopping_orders', JSON.stringify(this.orders));
        }

        async initCheckout() {
            // Retrieve cards from the new storage architecture
            let cards = [];
            if (typeof window.getPayCards === 'function') {
                cards = window.getPayCards();
            }
            if (!cards || cards.length === 0) {
                cards = [
                    {
                        id: 'card1',
                        name: 'AMERICAN EXPRESS',
                        number: '**** **** **** 9898',
                        icon: 'fa-university',
                    },
                    {
                        id: 'card2',
                        name: 'J.P. Morgan',
                        number: '**** **** **** 8888',
                        icon: 'fa-credit-card',
                    },
                ];
            }

            // Retrieve friends from iMessage storage
            let friends = [];
            if (window.imStorage && window.imStorage.loadFriends) {
                try {
                    friends = await window.imStorage.loadFriends();
                } catch (e) {}
            }

            if (!this.selectedCard && cards.length > 0) {
                this.selectedCard = cards[0];
            }
            // Ensure selected friend exists in current friends list, otherwise pick first
            if (friends.length > 0) {
                if (
                    !this.selectedFriend ||
                    !friends.find((f) => String(f.id) === String(this.selectedFriend.id))
                ) {
                    this.selectedFriend = friends[0];
                }
            } else {
                this.selectedFriend = null;
            }

            if (this.payDesc && this.selectedCard) {
                this.payDesc.textContent = `${this.selectedCard.name} (${this.selectedCard.number.slice(-4)})`;
            }
            if (this.friendDesc) {
                this.friendDesc.textContent = this.selectedFriend
                    ? this.selectedFriend.name || this.selectedFriend.nickname || 'Unknown Char'
                    : 'select friends';
            }
        }

        async openCardSelection() {
            if (!this.cardSelectionModal || !this.cardList) return;

            this.cardList.innerHTML = '';

            let cards = [];
            let balance = 0;
            if (typeof window.getPayCards === 'function') {
                cards = window.getPayCards();
            }
            if (typeof window.getPayBalance === 'function') {
                balance = window.getPayBalance();
            }

            if (!cards || cards.length === 0) {
                cards = [
                    {
                        id: 'card1',
                        name: 'AMERICAN EXPRESS',
                        number: '**** **** **** 9898',
                        icon: 'fa-university',
                    },
                    {
                        id: 'card2',
                        name: 'J.P. Morgan',
                        number: '**** **** **** 8888',
                        icon: 'fa-credit-card',
                    },
                ];
            }

            if (this.cardBalance) {
                this.cardBalance.textContent = `$${balance.toFixed(2)}`;
            }

            cards.forEach((card) => {
                const el = document.createElement('div');
                el.style.cssText =
                    'background: rgba(255, 255, 255, 0.82); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; border: 1px solid rgba(17,17,17,0.09); ';

                const isSelected =
                    this.selectedCard && String(this.selectedCard.id) === String(card.id);

                el.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(17,17,17,0.06); display: flex; justify-content: center; align-items: center; color: #111;">
                            <i class="fas ${card.icon || 'fa-credit-card'}"></i>
                        </div>
                        <div style="display: flex; flex-direction: column;">
                            <div style="font-size: 15px; font-weight: 700; color: #111;">${card.name}</div>
                            <div style="font-size: 13px; color: #73706a; font-family: monospace;">${card.number}</div>
                        </div>
                    </div>
                    ${isSelected ? '<i class="fas fa-check-circle" style="color: #a97642; font-size: 20px;"></i>' : '<div style="width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(17,17,17,0.15);"></div>'}
                `;

                el.addEventListener('click', () => {
                    this.selectedCard = card;
                    if (this.payDesc) {
                        this.payDesc.textContent = `${this.selectedCard.name} (${this.selectedCard.number.slice(-4)})`;
                    }
                    this.cardSelectionModal.style.display = 'none';
                    this.cardSelectionModal.classList.remove('active');
                });

                this.cardList.appendChild(el);
            });

            this.cardSelectionModal.style.display = 'flex';
            requestAnimationFrame(() => {
                this.cardSelectionModal.classList.add('active');
            });
        }

        async openCharSelection() {
            if (!this.charSelectionModal || !this.charList) return;

            this.charList.innerHTML = '';

            let friends = [];
            if (window.imStorage && window.imStorage.loadFriends) {
                try {
                    friends = await window.imStorage.loadFriends();
                } catch (e) {}
            }

            if (friends.length === 0) {
                this.charList.innerHTML =
                    '<div style="text-align: center; padding: 20px; color: #73706a;">no friends yet</div>';
            } else {
                friends.forEach((friend) => {
                    const el = document.createElement('div');
                    el.style.cssText =
                        'background: rgba(255, 255, 255, 0.82); border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; border: 1px solid rgba(17,17,17,0.09); ';

                    const isSelected =
                        this.selectedFriend && String(this.selectedFriend.id) === String(friend.id);
                    const name = friend.name || friend.nickname || 'Unknown Char';
                    let avatarHtml = `<div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(17,17,17,0.06); display: flex; justify-content: center; align-items: center; color: #73706a;"><i class="fas fa-user"></i></div>`;
                    if (friend.avatar) {
                        avatarHtml = `<img src="${friend.avatar}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(17,17,17,0.09);">`;
                    }

                    el.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 12px;">
                            ${avatarHtml}
                            <div style="display: flex; flex-direction: column;">
                                <div style="font-size: 15px; font-weight: 700; color: #111;">${name}</div>
                                <div style="font-size: 13px; color: #73706a; max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${friend.signature || ''}</div>
                            </div>
                        </div>
                        ${isSelected ? '<i class="fas fa-check-circle" style="color: #a97642; font-size: 20px;"></i>' : '<div style="width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(17,17,17,0.15);"></div>'}
                    `;

                    el.addEventListener('click', () => {
                        this.selectedFriend = friend;
                        if (this.friendDesc) {
                            this.friendDesc.textContent = name;
                        }
                        this.charSelectionModal.style.display = 'none';
                        this.charSelectionModal.classList.remove('active');
                    });

                    this.charList.appendChild(el);
                });
            }

            this.charSelectionModal.style.display = 'flex';
            requestAnimationFrame(() => {
                this.charSelectionModal.classList.add('active');
            });
        }

        async processPayment() {
            const method = document.querySelector(
                'input[name="shopping-payment-method"]:checked',
            )?.value;
            let subtotal = 0;
            this.cart.forEach((item) => (subtotal += item.priceVal));
            const total = subtotal + 5; // +5 delivery

            const itemNames = this.cart.map((item) => item.name).join(', ');

            if (method === 'pay') {
                if (!this.selectedCard) {
                    window.showToast ? window.showToast('请选择支付卡片') : alert('请选择支付卡片');
                    return;
                }

                const latestCard = window
                    .getPayCards?.()
                    .find((card) => String(card.id) === String(this.selectedCard.id));
                if (!latestCard) {
                    window.showToast?.('支付卡片不存在，请重新选择');
                    return;
                }
                this.selectedCard = latestCard;
                const cardBalance = Number(latestCard.balance);

                if (cardBalance >= total) {
                    let paymentSuccess = false;
                    if (typeof window.addPayTransaction === 'function') {
                        paymentSuccess = window.addPayTransaction(
                            total,
                            'Shopping',
                            'expense',
                            this.selectedCard.id,
                        );
                    }

                    if (paymentSuccess) {
                        // Save to orders
                        this.orders.unshift(
                            ...this.createOrdersFromCart(
                                this.selectedCard.type === 'family'
                                    ? `Family (${this.selectedCard.name})`
                                    : 'Pay',
                                'Paid',
                            ),
                        );
                        this.saveOrders();

                        this.cart = [];
                        this.saveCart();
                        this.renderCart();
                        this.checkoutSheet?.classList.remove('active');
                        window.showToast
                            ? window.showToast('Payment successful')
                            : alert('Payment successful');
                    } else {
                        window.showToast ? window.showToast('支付失败') : alert('支付失败');
                    }
                } else {
                    window.showToast ? window.showToast('余额不足') : alert('余额不足');
                }
            } else if (method === 'friend') {
                if (!this.selectedFriend) {
                    window.showToast ? window.showToast('请选择代付好友') : alert('请选择代付好友');
                    return;
                }

                const friendName =
                    this.selectedFriend.name || this.selectedFriend.nickname || 'Unknown Char';

                // Construct fallback text message
                const msgText = `Pay for me\n: ${itemNames}\n Price: $${total.toFixed(2)}`;

                // Construct HTML Card for modern pipeline
                const htmlCard = `
                    <div style="background: #f7f7f5; border-radius: 16px; padding: 16px; min-width: 220px; max-width: 280px; color: #111111;  border: 1px solid rgba(17,17,17,0.09); display: inline-block;">
                        <div style="font-size: 12px; color: #73706a; margin-bottom: 12px; display: flex; align-items: center; gap: 6px; font-weight: 700;">
                            <i class="fas fa-bag-shopping" style="color: #a97642;"></i> Shop Request
                        </div>
                        <div style="font-size: 15px; font-weight: 700; margin-bottom: 6px; white-space: normal; word-break: break-word; line-height: 1.4;">${itemNames}</div>
                        <div style="font-size: 24px; font-weight: 800; color: #111111; margin-top: 14px; margin-bottom: 16px;">$${total.toFixed(2)}</div>
                        <div style="background: #a97642; color: #ffffff; text-align: center; padding: 10px 0; border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer;">Pay Now</div>
                    </div>
                `;

                let success = false;

                if (window.imApp && window.imApp.appendFriendMessage) {
                    try {
                        // Crucial: ensure historical messages are loaded in memory so we append, not overwrite
                        if (window.imApp.ensureFriendMessagesLoaded) {
                            await window.imApp.ensureFriendMessagesLoaded(this.selectedFriend.id);
                        }

                        const newMsg = {
                            role: 'user',
                            type: 'html',
                            text: msgText,
                            content: htmlCard,
                            timestamp: Date.now(),
                        };

                        success = await window.imApp.appendFriendMessage(
                            this.selectedFriend.id,
                            newMsg,
                            { silent: true },
                        );

                        // Trigger render if this chat is currently active
                        if (
                            success &&
                            window.imData &&
                            window.imData.currentActiveFriend &&
                            String(window.imData.currentActiveFriend.id) ===
                                String(this.selectedFriend.id)
                        ) {
                            const activeContainer = document.querySelector(
                                '.active-chat-interface .ins-chat-messages',
                            );
                            if (
                                activeContainer &&
                                window.imChat &&
                                window.imChat.appendMessageToContainer
                            ) {
                                window.imChat.appendMessageToContainer(
                                    window.imData.currentActiveFriend,
                                    activeContainer,
                                    newMsg,
                                );
                            }
                        }
                    } catch (e) {
                        console.error('Failed to append shop request message:', e);
                    }
                }

                if (success) {
                    this.orders.unshift(
                        ...this.createOrdersFromCart(
                            `pay for me (${friendName})`,
                            'Payment request sent',
                        ),
                    );
                    this.saveOrders();

                    this.cart = [];
                    this.saveCart();
                    this.renderCart();
                    this.checkoutSheet?.classList.remove('active');
                    window.showToast
                        ? window.showToast('Payment request sent')
                        : alert('Payment request sent');
                } else {
                    window.showToast
                        ? window.showToast('无法发送代付请求')
                        : alert('无法发送代付请求');
                }
            }
        }

        renderOrders() {
            if (!this.ordersList) return;
            this.ordersList.innerHTML = '';

            if (this.orders.length === 0) {
                this.ordersList.innerHTML = `
                    <div style="text-align: center; padding: 40px 20px; color: #8e8e93;">
                        <i class="fas fa-receipt" style="font-size: 40px; margin-bottom: 15px; opacity: 0.5;"></i>
                        <div style="font-size: 15px;">No Order History Yet</div>
                    </div>
                `;
                return;
            }

            this.orders.forEach((order, index) => {
                const el = document.createElement('div');
                el.style.cssText =
                    'background: #fff; border-radius: 16px; padding: 16px;  position: relative;';

                const itemNames = order.items.map((i) => i.name).join(', ');
                let mediaHtml = '';
                order.items.slice(0, 3).forEach((item) => {
                    mediaHtml += `<div style="width: 40px; height: 40px; border-radius: 8px; background: ${item.mediaBg}; display: flex; justify-content: center; align-items: center; color: #fff; font-size: 16px; flex-shrink: 0;">${item.iconHtml}</div>`;
                });
                if (order.items.length > 3) {
                    mediaHtml += `<div style="width: 40px; height: 40px; border-radius: 8px; background: #f2f2f7; display: flex; justify-content: center; align-items: center; color: #8e8e93; font-size: 12px; font-weight: 600; flex-shrink: 0;">+${order.items.length - 3}</div>`;
                }

                let displayStatus = order.status;

                const ts = order.timestamp || order.id; // fallback to id which is Date.now()
                const elapsed = (Date.now() - ts) / 1000;
                const isFood = order.items.some((i) => i.isFood);

                const step1Text = isFood ? 'picked' : 'shipped';
                const step2Text = isFood ? 'delivery' : 'in transit';
                const step3Text = 'delivered';

                // Add staggered animation delay
                const delay = index * 0.1;
                el.className = 'shopping-order-card';
                el.dataset.orderId = String(order.id);
                el.style.animationDelay = `${delay}s`;
                // Remove inline styles that clash with css classes
                el.style.cssText = `animation-delay: ${delay}s;`;

                el.innerHTML = `
                    <div class="shopping-order-header">
                        <div class="shopping-order-date">${order.date}</div>
                        <button class="shopping-order-delete-btn shopping-order-delete" data-index="${index}">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>

                    <div class="shopping-order-progress">
                        <div class="shopping-order-track"></div>
                        <div class="shopping-order-fill"></div>

                        <div class="shopping-order-nodes">
                            <!-- Node 1 -->
                            <div class="shopping-order-node">
                                <div class="shopping-order-icon-wrap">
                                    <i class="fas fa-check"></i>
                                </div>
                                <div class="shopping-order-node-text">${step1Text}</div>
                            </div>
                            <!-- Node 2 -->
                            <div class="shopping-order-node">
                                <div class="shopping-order-icon-wrap">
                                    <i class="fas fa-motorcycle"></i>
                                </div>
                                <div class="shopping-order-node-text">${step2Text}</div>
                            </div>
                            <!-- Node 3 -->
                            <div class="shopping-order-node">
                                <div class="shopping-order-icon-wrap">
                                    <i class="fas fa-home"></i>
                                </div>
                                <div class="shopping-order-node-text">${step3Text}</div>
                            </div>
                        </div>
                    </div>

                    <div class="shopping-order-item-inline-wrap">
                        <div class="shopping-order-items-scroll inline-mode">
                            ${order.items
                                .map((item) => {
                                    const mediaImage = this.getProductImage(item);
                                    return `
                                    <div class="shopping-order-item-media" style="background: ${item.mediaBg}; ${mediaImage ? `background-image: ${mediaImage}; background-position: center; background-size: cover; background-repeat: no-repeat;` : ''}">
                                        ${mediaImage ? '' : item.iconHtml}
                                    </div>
                                `;
                                })
                                .join('')}
                        </div>
                        <div class="shopping-order-title inline-mode">${itemNames}</div>
                    </div>

                    <div class="shopping-order-footer">
                        <div class="shopping-order-method">Pay</div>
                        <div class="shopping-order-price-wrap">
                            <button class="shopping-order-gift-btn" data-index="${index}" style="margin-right: 8px; background: #000; color: #fff; border: none; border-radius: 12px; padding: 6px 12px; font-size: 13px; font-weight: 600; cursor: pointer;">Gift</button>
                            <button class="shopping-order-comment-btn" data-product="${order.items.length > 0 ? order.items[0].name : ''}">Review</button>
                            <div class="shopping-order-price">$${order.total.toFixed(2)}</div>
                        </div>
                    </div>
                `;

                this.updateOrderProgress(order, el);
                const giftBtn = el.querySelector('.shopping-order-gift-btn');
                if (giftBtn) {
                    if (order.gifted) {
                        giftBtn.innerHTML = '<i class="fas fa-gift" aria-hidden="true"></i>';
                        giftBtn.classList.add('shopping-order-gifted-icon');
                        giftBtn.setAttribute('aria-label', 'Gifted');
                        giftBtn.disabled = true;
                        giftBtn.removeAttribute('style');
                    } else {
                        giftBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const idx = parseInt(giftBtn.dataset.index, 10);
                            const orderToGift = this.orders[idx];
                            this.openGiftCharSelection(orderToGift, idx);
                        });
                    }
                }

                const deleteBtn = el.querySelector('.shopping-order-delete-btn');
                if (deleteBtn) {
                    deleteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const idx = parseInt(deleteBtn.dataset.index, 10);
                        this.orders.splice(idx, 1);
                        this.saveOrders();
                        this.renderOrders();
                    });
                }

                const commentBtn = el.querySelector('.shopping-order-comment-btn');
                if (commentBtn) {
                    commentBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const productName = commentBtn.dataset.product;
                        if (!productName) return;

                        this.currentReviewProduct = productName;
                        if (!this.ratingSheet) this.initRatingSheet();

                        // Reset form
                        this.currentRating = 5;
                        this.ratingText.value = '';
                        if (this.ratingStars) {
                            Array.from(this.ratingStars).forEach((s) => {
                                s.className = 'fas fa-star';
                                s.style.color = '#ff9500';
                            });
                        }

                        this.ratingSheet.classList.add('active');
                    });
                }

                this.ordersList.appendChild(el);
            });
        }

        getProductImage(product) {
            const defaults = {
                Espresson: 'assets/shopping/food-coffee.jpg',
                'Per Se Menu': 'assets/shopping/food-per-se.jpg',
                'Mase Omakase': 'assets/shopping/food-mase.jpg',
                'Romanée-Conti': 'assets/shopping/mall-drc.jpg',
                'Serpenti Viper Bracelet': 'assets/shopping/mall-bylgarl.jpg',
                'Hermes Birkin': 'assets/shopping/mall-hermes.jpg',
                'Vintage Alhambra': 'assets/shopping/mall-vca.jpg',
            };
            if (product.mediaImage && product.mediaImage !== 'none') {
                return product.mediaImage.replace(/"/g, "'");
            }
            return defaults[product.name] ? `url('${defaults[product.name]}')` : '';
        }

        setDetailMedia(element, product) {
            const hasImage = product.mediaImage && product.mediaImage !== 'none';
            element.innerHTML = hasImage ? '' : product.iconHtml;
            element.style.background = product.mediaBg;
            element.style.backgroundImage = hasImage ? product.mediaImage : '';
            element.style.backgroundPosition = 'center';
            element.style.backgroundSize = 'cover';
            element.style.backgroundRepeat = 'no-repeat';
        }

        openDetail(product, isFood = false, card = null) {
            this.currentProductCard = card;
            product.isFood = isFood;
            this.currentProduct = product;

            if (isFood) {
                if (this.foodDetailName) this.foodDetailName.textContent = product.name;
                if (this.foodDetailPrice) {
                    const val = product.price.replace('$', '');
                    this.foodDetailPrice.innerHTML = `<span style="font-size: 16px;">$</span>${val}`;
                }
                if (this.foodBottomPrice) this.foodBottomPrice.textContent = product.price;
                if (this.foodDetailDesc) this.foodDetailDesc.textContent = product.desc;
                if (this.foodDetailMedia) {
                    this.setDetailMedia(this.foodDetailMedia, product);
                }
                if (this.foodDetailSheet) {
                    this.foodDetailSheet.classList.add('active');
                }
            } else {
                if (this.detailName) this.detailName.textContent = product.name;
                if (this.detailPrice) this.detailPrice.textContent = product.price;
                if (this.detailDesc) this.detailDesc.textContent = product.desc;
                if (this.detailMedia) {
                    this.setDetailMedia(this.detailMedia, product);
                }

                // Update QA Trigger Preview
                this.renderQA(product.name, false);

                if (this.detailSheet) {
                    this.detailSheet.classList.add('active');
                }
            }

            // Render comments for this product
            this.renderComments(product.name, isFood);
        }

        renderQA(productName, isFood) {
            const qaTrigger = document.getElementById('shopping-mall-qa-trigger');
            const qaContainer = document.getElementById('shopping-qa-container');
            const qaSheetTitle = document.getElementById('shopping-qa-sheet-title');

            if (!qaContainer) return;

            if (isFood) {
                if (qaTrigger) qaTrigger.style.display = 'none';
                return;
            } else {
                if (qaTrigger) qaTrigger.style.display = 'block';
            }

            let qaObj = {};
            try {
                const stored = durableStorage.getItem('shopping_qa');
                if (stored) qaObj = JSON.parse(stored);
            } catch (err) {}

            const qaList = qaObj[productName] || [];

            if (qaSheetTitle) qaSheetTitle.textContent = `Q&A (${qaList.length})`;

            if (qaTrigger) {
                qaTrigger.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                        <div style="font-size: 16px; font-weight: 700; color: #111;">Q&A (${qaList.length})</div>
                        <div style="font-size: 13px; color: #111; font-weight: 600; display: flex; align-items: center;">See All <i class="fas fa-chevron-right" style="font-size: 10px; margin-left: 4px;"></i></div>
                    </div>
                `;

                if (qaList.length === 0) {
                    qaTrigger.innerHTML +=
                        '<div style="font-size: 14px; color: #8e8e93;">no answers yet</div>';
                } else {
                    const topQa = qaList.slice(0, 2);
                    topQa.forEach((qa) => {
                        const randomAnswersCount = Math.floor(Math.random() * 5) + 1;
                        qaTrigger.innerHTML += `
                            <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px;">
                                <span style="background: #111; color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: bold; margin-top: 2px;">Q</span>
                                <div style="flex: 1; font-size: 14px; color: #111; line-height: 1.4;">${qa.q}</div>
                                <div style="font-size: 12px; color: #8e8e93; white-space: nowrap;">${randomAnswersCount} answers</div>
                            </div>
                        `;
                    });
                }
            }

            qaContainer.innerHTML = '';
            if (qaList.length === 0) {
                qaContainer.innerHTML =
                    '<div style="text-align: center; color: #8e8e93; font-size: 14px; padding: 20px 0;">no answers yet</div>';
            } else {
                qaList.forEach((qa) => {
                    const el = document.createElement('div');
                    el.style.cssText =
                        'display: flex; flex-direction: column; gap: 8px; padding-bottom: 12px; border-bottom: 1px solid rgba(17,17,17,0.05);';
                    el.innerHTML = `
                        <div style="display: flex; align-items: flex-start; gap: 8px;">
                            <span style="background: #111; color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: bold; margin-top: 2px;">Q</span>
                            <div style="font-size: 15px; font-weight: 600; color: #111; line-height: 1.4;">${qa.q}</div>
                        </div>
                        <div style="display: flex; align-items: flex-start; gap: 8px; margin-top: 4px;">
                            <span style="background: #e5e5ea; color: #8e8e93; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: bold; margin-top: 2px;">A</span>
                            <div style="font-size: 14px; color: #333; line-height: 1.5;">${qa.a}</div>
                        </div>
                    `;
                    qaContainer.appendChild(el);
                });
            }
        }

        renderComments(productName, isFood) {
            // Find the reviews container
            const sheet = isFood ? this.foodDetailSheet : this.detailSheet;
            if (!sheet) return;

            // hide old comment section
            const oldContainer = sheet.querySelector(
                isFood ? '#shopping-food-detail-comments' : '#shopping-detail-comments',
            );
            if (oldContainer) {
                oldContainer.style.display = 'none';
            }

            const reviewsContainerList = document.getElementById(
                isFood ? 'shopping-food-reviews-list' : 'shopping-reviews-list',
            );
            const titleEl = document.getElementById(
                isFood ? 'shopping-food-reviews-title' : 'shopping-reviews-title',
            );

            if (!reviewsContainerList) return;

            let commentsObj = {};
            try {
                const stored = durableStorage.getItem('shopping_comments');
                if (stored) commentsObj = JSON.parse(stored);
            } catch (err) {}

            const comments = commentsObj[productName] || [];

            if (titleEl) {
                titleEl.textContent = isFood
                    ? `DELIVERY REVIEW (${comments.length})`
                    : `Reviews (${comments.length})`;
            }

            reviewsContainerList.innerHTML = '';

            if (comments.length === 0) {
                reviewsContainerList.innerHTML =
                    '<div style="font-size: 14px; color: #8e8e93; text-align: center; padding: 10px 0;">no reviews yet</div>';
            }
        }

        initRatingSheet() {
            if (document.getElementById('shopping-rating-sheet')) return;

            const sheetHtml = `
            <div class="bottom-sheet-overlay detail-sheet-overlay shopping-centered-overlay" id="shopping-rating-sheet" style="z-index:1200;">
              <section class="shopping-centered-card" role="dialog" aria-modal="true" aria-labelledby="shopping-rating-title">
                <div class="shopping-modal-header"><h2 id="shopping-rating-title">REVIEWS</h2><button type="button" class="shopping-modal-close" id="shopping-rating-close" aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button></div>
                <div class="shopping-modal-scroll" style="padding:20px;">
                  <div id="shopping-rating-stars" style="display:flex;justify-content:center;gap:15px;margin-bottom:24px;">${[1, 2, 3, 4, 5].map((value) => `<i class="fas fa-star" data-val="${value}" style="font-size:32px;color:#ff9500;cursor:pointer;"></i>`).join('')}</div>
                  <textarea id="shopping-rating-text" placeholder="If you want to create something of value, be prepared to be judged." style="width:100%;height:120px;border:none;background:#f7f7f5;border-radius:12px;padding:16px;font-size:15px;resize:none;outline:none;margin-bottom:20px;box-sizing:border-box;"></textarea>
                  <button type="button" id="shopping-rating-submit" class="shopping-modal-primary">submit review</button>
                </div>
              </section>
            </div>`;

            document.body.insertAdjacentHTML('beforeend', sheetHtml);

            this.ratingSheet = document.getElementById('shopping-rating-sheet');
            this.ratingStars = document.getElementById('shopping-rating-stars').children;
            this.ratingText = document.getElementById('shopping-rating-text');
            this.ratingSubmit = document.getElementById('shopping-rating-submit');

            document
                .getElementById('shopping-rating-close')
                .addEventListener('click', () => this.ratingSheet.classList.remove('active'));
            this.ratingSheet.addEventListener('keydown', (event) => {
                if (event.key === 'Escape') this.ratingSheet.classList.remove('active');
            });
            this.currentRating = 5;

            Array.from(this.ratingStars).forEach((star) => {
                star.addEventListener('click', (e) => {
                    this.currentRating = parseInt(e.target.dataset.val, 10);
                    Array.from(this.ratingStars).forEach((s, idx) => {
                        if (idx < this.currentRating) {
                            s.className = 'fas fa-star';
                            s.style.color = '#ff9500';
                        } else {
                            s.className = 'far fa-star';
                            s.style.color = '#e5e5ea';
                        }
                    });
                });
            });

            this.ratingSubmit.addEventListener('click', () => {
                const text = this.ratingText.value.trim();
                if (!text) {
                    if (window.showToast) window.showToast('请输入评价内容');
                    else alert('请输入评价内容');
                    return;
                }

                if (!this.currentReviewProduct) return;

                let commentsObj = {};
                try {
                    const stored = durableStorage.getItem('shopping_comments');
                    if (stored) commentsObj = JSON.parse(stored);
                } catch (err) {}

                if (!commentsObj[this.currentReviewProduct]) {
                    commentsObj[this.currentReviewProduct] = [];
                }

                commentsObj[this.currentReviewProduct].unshift({
                    user: '我',
                    text: text,
                    rating: this.currentRating,
                    date: new Date().toLocaleDateString(),
                });

                durableStorage.setItem('shopping_comments', JSON.stringify(commentsObj));

                if (window.showToast) window.showToast('Review published');
                else alert('Review published');

                this.ratingSheet.classList.remove('active');

                // Refresh if currently on that detail view
                if (this.currentProduct && this.currentProduct.name === this.currentReviewProduct) {
                    this.renderComments(this.currentReviewProduct, this.currentProduct.isFood);
                }
            });

            // Allow closing by clicking outside
            this.ratingSheet.addEventListener('click', (e) => {
                if (e.target === this.ratingSheet) {
                    this.ratingSheet.classList.remove('active');
                }
            });
        }

        openAllReviews(productName, isFood) {
            const sheet = document.getElementById('shopping-all-reviews-sheet');
            const container = document.getElementById('shopping-all-reviews-container');
            const titleEl = document.getElementById('shopping-all-reviews-sheet-title');

            if (!sheet || !container) return;

            let commentsObj = {};
            try {
                const stored = durableStorage.getItem('shopping_comments');
                if (stored) commentsObj = JSON.parse(stored);
            } catch (err) {}

            const comments = commentsObj[productName] || [];

            if (titleEl) {
                titleEl.textContent = isFood
                    ? `DELIVERY REVIEW (${comments.length})`
                    : `Reviews (${comments.length})`;
            }

            container.innerHTML = '';

            if (comments.length === 0) {
                container.innerHTML =
                    '<div style="text-align: center; padding: 40px; color: #8e8e93;">no reviews yet</div>';
            } else {
                comments.forEach((c) => {
                    const cEl = document.createElement('div');
                    cEl.style.cssText =
                        'display: flex; gap: 12px; align-items: flex-start; padding-bottom: 12px; border-bottom: 1px solid rgba(17,17,17,0.05);';

                    let starsHtml = '';
                    const stars = c.rating || 5;
                    for (let i = 0; i < 5; i++) {
                        if (i < stars) {
                            starsHtml +=
                                '<i class="fas fa-star" style="color: #ff9500; font-size: 10px;"></i>';
                        } else {
                            starsHtml +=
                                '<i class="far fa-star" style="color: #e5e5ea; font-size: 10px;"></i>';
                        }
                    }

                    cEl.innerHTML = `
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: #f2f2f7; display: flex; justify-content: center; align-items: center; font-size: 16px; color: #8e8e93; flex-shrink: 0;"><i class="fas fa-user"></i></div>
                        <div style="flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                <div style="font-size: 15px; font-weight: 600; color: #111;">${c.user}</div>
                                <div style="font-size: 12px; color: #8e8e93;">${c.date}</div>
                            </div>
                            <div style="margin-bottom: 8px; display: flex; gap: 2px;">${starsHtml}</div>
                            <div style="font-size: 15px; color: #333; line-height: 1.5;">${c.text}</div>
                        </div>
                    `;
                    container.appendChild(cEl);
                });
            }

            sheet.classList.add('active');
        }

        closeDetail() {
            if (this.detailSheet) this.detailSheet.classList.remove('active');
            if (this.foodDetailSheet) this.foodDetailSheet.classList.remove('active');
        }

        ['loadCart']() {
            try {
                const savedCart = durableStorage.getItem('shopping_cart');
                if (savedCart) {
                    const result_272 = JSON.parse(savedCart);
                    if (!Array.isArray(result_272)) return [];
                    const map_273 = result_272.map((value_274) => ({
                        ...value_274,
                        priceVal: handleAction_4(value_274?.price || value_274?.priceVal),
                    }));
                    return (
                        JSON.stringify(result_272) !== JSON.stringify(map_273) &&
                            durableStorage.setItem('shopping_cart', JSON.stringify(map_273)),
                        map_273
                    );
                }
            } catch (e_9) {
                console.error('Failed to load cart from localStorage', e_9);
            }
            return [];
        }
        saveCart() {
            try {
                durableStorage.setItem('shopping_cart', JSON.stringify(this.cart));
            } catch (e) {
                console.error('Failed to save cart to localStorage', e);
            }
        }

        ['addToCart'](value_277) {
            const priceVal_2 = handleAction_4(value_277.price);
            this.cart.push({
                ...value_277,
                priceVal: priceVal_2,
                id: handleAction_5('cart'),
            });
            this.saveCart();
            this.renderCart();
        }
        removeFromCart(index) {
            this.cart.splice(index, 1);
            this.saveCart();
            this.renderCart();
        }

        renderCart() {
            if (!this.cartEmptyState || !this.cartContent || !this.cartList) return;

            if (this.cart.length === 0) {
                this.cartEmptyState.style.display = 'flex';
                this.cartContent.style.display = 'none';
                return;
            }

            this.cartEmptyState.style.display = 'none';
            this.cartContent.style.display = 'flex';

            this.cartList.innerHTML = '';
            let subtotal = 0;

            this.cart.forEach((item, index) => {
                subtotal += item.priceVal;
                const mediaImage = this.getProductImage(item);

                const itemEl = document.createElement('div');
                itemEl.style.display = 'flex';
                itemEl.style.alignItems = 'center';
                itemEl.style.gap = '15px';
                itemEl.style.padding = '10px';
                itemEl.style.background = '#fff';
                itemEl.style.borderRadius = '12px';
                itemEl.style.boxShadow = '0 2px 10px rgba(0,0,0,0.03)';

                itemEl.innerHTML = `
                    <div style="width: 50px; height: 50px; border-radius: 10px; background: ${item.mediaBg}; ${mediaImage ? `background-image: ${mediaImage}; background-position: center; background-size: cover; background-repeat: no-repeat;` : ''} display: flex; justify-content: center; align-items: center; color: #fff; font-size: 20px;">
                        ${mediaImage ? '' : item.iconHtml}
                    </div>
                    <div style="flex: 1;">
                        <div style="font-weight: 700; font-size: 15px;">${item.name}</div>
                        <div style="color: #a97642; font-weight: 700; margin-top: 4px;">${item.price}</div>
                    </div>
                    <div class="shopping-cart-remove" style="width: 30px; height: 30px; border-radius: 50%; background: #ffebee; color: #ff3b30; display: flex; justify-content: center; align-items: center; cursor: pointer;">
                        <i class="fas fa-trash-alt" style="font-size: 12px;"></i>
                    </div>
                `;

                const removeBtn = itemEl.querySelector('.shopping-cart-remove');
                removeBtn.addEventListener('click', () => {
                    this.removeFromCart(index);
                });

                this.cartList.appendChild(itemEl);
            });

            if (this.cartSubtotal) this.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            const deliveryFee = 5;
            if (this.cartTotal)
                this.cartTotal.textContent = `$${(subtotal + deliveryFee).toFixed(2)}`;
        }

        ['open']() {
            if (!this.view) return;
            this.syncProfile();
            this.view.style.display = 'flex';
            window.requestAnimationFrame(() => {
                this.view.classList.add('active');
                this.switchTab('food', {
                    force: true,
                });
            });
            document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fbfbfc');
        }
        ['close']() {
            if (!this.view) return;
            this.stopOrdersRefresh();
            this.view.classList.remove('active');
            window.setTimeout(() => {
                !this.view.classList.contains('active') && (this.view.style.display = 'none');
            }, 340);
            document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#ffffff');
        }
        ['switchTab'](tab_3, options_2 = {}) {
            const currentTab = this.tabs.includes(tab_3) ? tab_3 : 'food';
            if (this.hasSelectedTab && this.currentTab === currentTab && !options_2.force) return;
            const index = this.tabs.indexOf(currentTab),
              shouldScroll = options_2.scroll !== false;
            this.currentTab = currentTab, this.hasSelectedTab = true;
            shouldScroll && this.panelsWrap && (index === 0 || this.panelsWidth ? this.panelsWrap.scrollTo({
              left: index * this.panelsWidth,
              behavior: "auto"
            }) : window.requestAnimationFrame(() => {
              if (this.currentTab !== currentTab || !this.view.classList.contains("active")) return;
              const width = this.panelsWidth || this.panelsWrap.clientWidth;
              this.panelsWrap.scrollTo({
                left: index * width,
                behavior: "auto"
              });
            }));
            if (this.manualAddBtn) this.manualAddBtn.hidden = !["food", "mall"].includes(currentTab);
            if (currentTab === "me") this.syncProfile();
            this.navItems?.forEach(item => {
              const active = item.dataset.tab === currentTab;
              item.classList.toggle("active", active), item.setAttribute("aria-pressed", String(active));
            }), this.panels?.forEach(panel => {
              panel.classList.toggle("active", panel.dataset.tab === currentTab);
            }), this.indicator?.style.setProperty("--shopping-nav-offset", index * 100 + "%");
          }
    }

    function initShoppingApp() {
        if (window.shoppingApp) return window.shoppingApp;
        window.shoppingApp = new ShoppingApp();
        const appBtn = document.getElementById('app-shopping-btn');
        if (appBtn) {
            appBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                if (window.isJiggleMode) return;
                window.shoppingApp?.open();
            });
        }
        return window.shoppingApp;
    }

    function initShoppingAppAfterStorageReady() {
        if (window.shoppingDataReadyPromise) return window.shoppingDataReadyPromise;
        const initialize = () => {
            initShoppingApp();
            return true;
        };

        if (
            window.globalDataReadyPromise &&
            typeof window.globalDataReadyPromise.then === 'function'
        ) {
            window.shoppingDataReadyPromise = window.globalDataReadyPromise
                .then(initialize)
                .catch((error) => {
                    console.warn('Shopping global data recovery failed:', error);
                    initialize();
                    return false;
                });
        } else {
            initialize();
            window.shoppingDataReadyPromise = Promise.resolve(true);
        }
        return window.shoppingDataReadyPromise;
    }

    (
        window.u2OnStorageReady ||
        ((callback) => document.addEventListener('DOMContentLoaded', callback))
    )(initShoppingAppAfterStorageReady);
})();
