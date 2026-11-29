import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';
 
export const routing = defineRouting({
  locales: ['pl', 'en', 'uk'],
  defaultLocale: 'pl',
  localeDetection: false  
});
 
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);