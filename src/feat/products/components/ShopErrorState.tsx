
export default function ShopErrorState({message}:{message:string}) {
    return (
        <p className="text-sm text-red-600 py-12 text-center">
            {message}
        </p>)
}
