import HomePage from "../pages/HomePage/HomePage";
import OrderPage from "../pages/OrderPage/OrderPage";
import ProductsPage from "../pages/ProductsPage/ProductsPage";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import TypeProductsPage from "../pages/TypeProductsPage/TypeProductsPage";
import SignInPage from "../pages/SignInPage/SignInPage";
import SignUpPage from "../pages/SignUpPage/SignUpPage";
import ProductDetail from "../pages/ProductDetail/ProductDetail";

export const routes = [
    {
        path:"/",
        page: HomePage,
        isShowHeader: true
    },
    {
        path:"/order",
        page: OrderPage,
        isShowHeader: true
    },
    {
        path:"/products",
        page: ProductsPage,
        isShowHeader: true
    },
    {
        path:"/type",
        page: TypeProductsPage,
        isShowHeader: true
    },
    {
        path:"/sign-in",
        page: SignInPage,
        isShowHeader: false
    },
    {
        path:"/sign-up",
        page: SignUpPage,
        isShowHeader: false
    },
    {
        path:"/product-detail",
        page: ProductDetail,
        isShowHeader: true
    },
    {
        path:"*",
        page: NotFoundPage
    },
]
