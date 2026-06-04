let self = {
    range(from, to) {
        let range = [];

        if ( from < to ) {
            for ( let i = from; i <= to; i++ ) {
                range.push(i);
            }
        }
        else {
            for ( let i = from; i >= to; i-- ) {
                range.push(i);
            }
        }

        return range;
    },

    url_with_filters(url, default_filters = {}) {
        return window.Str.trim(url + '?' + new URLSearchParams(ReactiveStorage.getItem(`${url}__filters`) || default_filters).toString(), '?');
    },

    store_url_filters(url, filters) {
        ReactiveStorage.setItem(`${url}__filters`, filters);
    },

    alternative_windows() {
        let windows = ['current_month', 'last_month'];
        let months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

        //add passed months
        if ( new Date().getMonth() > 0 ) {
            windows = windows.concat(months.slice(0, new Date().getMonth() - 1).reverse());
        }

        //add the last 3 years
        let year = new Date().getFullYear();
        windows = windows.concat([(year)+'', (year - 1)+'', (year - 2)+'', (year - 3)+'']);
        windows.push('custom_range');

        return windows;
    },

    month_windows() {
        let windows = ['current_month', 'last_month'];
        let months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

        //add passed months
        if ( new Date().getMonth() > 0 ) {
            windows = windows.concat(months.slice(0, new Date().getMonth() - 1).reverse());
        }

        //add the last year's months
        let length = windows.length;
        if ( length < 8 ) {
            let last_year_months = months.slice(length - 8).reverse();

            let last_year = new Date().getFullYear() - 1;
            for ( let last_year_month of last_year_months ) {
                windows.push(`${last_year}-${Str.leading_zero(months.indexOf(last_year_month) + 1)}`);
            }
        }

        windows.push('custom_range');

        return windows;
    },
}

export default self;
