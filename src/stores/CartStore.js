import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { groupBy } from 'lodash'

export const CartStore = defineStore('cartStore', () => {

    //STATES
    const cartItems = ref([])

    //GETTERS

    const totalPrice = computed(() => cartItems.value.reduce((acumulador, elemento) => acumulador + elemento.price, 0))

    const groupedCart = computed(() => {
        const grouped = groupBy(cartItems.value, (item) => item.id)
        const sorted = Object.keys(grouped).sort()
        let inOrder = {}
        sorted.forEach((key) => (inOrder[key] = grouped[key]))
        return inOrder
    })

    //ACTIONS
    const addGame = (game) => {
        cartItems.value.push(game)
    }

    function decreaseQuantity(gameId) {
        const index = cartItems.value.findIndex(prod => prod.id === gameId)
        if (index !== -1) {
            cartItems.value.splice(index, 1);
        }
    }

    function removeGame(gameId) {


        const newArray=cartItems.value.filter((prod)=>prod.id != gameId)
        console.log(newArray)

       cartItems.value=newArray
    }


    return { cartItems, totalPrice, groupedCart, addGame, decreaseQuantity, removeGame }
})
