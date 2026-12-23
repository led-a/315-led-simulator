function getCategory(categoryId) {
    return jsonData?.categories?.find(c => c.id === categoryId);
}

function getItem(categoryId, itemId) {
    const category = getCategory(categoryId);
    if (!category) return null;

    if (category.items) {
        return category.items.find(i => i.id === itemId);
    }

    if (category.groups) {
        for (const group of category.groups) {
            const item = group.items.find(i => i.id === itemId);
            if (item) return item;
        }
    }

    return null;
}

function getName(items, itemId) {
    if (itemId == null) return "";

    const item = getItem(items, itemId);
    if (!item) return "";

    return (
        item.view?.normal?.ja?.name ??
        item.view?.normal2?.ja?.name ??
        item.view?.normal3?.ja?.name ??
        item.view?.normal4?.ja?.name ??
        item.view?.normal5?.ja?.name ??
        item.view?.small?.ja?.name ??
        item.view?.full?.ja?.name ??
        item.view?.small1?.ja?.name ??
        item.view?.small2?.ja?.name ??
        item.view?.full_small?.ja?.name ??
        item.view?.full_small1?.ja?.name ??
        item.view?.full_small2?.ja?.name ??
        ""
    );
}
