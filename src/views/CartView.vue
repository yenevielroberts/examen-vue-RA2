<script setup>
import { CartStore } from '@/stores/CartStore';

const cartoStore=CartStore()
console.log(cartoStore.cartItems.value)

</script>

<template>
    <h1>El teu carret</h1>
    <div v-if="!cartoStore.cartItems.length">
        <p>El teu carret es bui</p>
    </div>
    <div v-else>
        <div v-for="(game, name) in cartoStore.groupedCart"
        :key="name">

            <div class="cartItem">
                <div>
                <p>{{ game[0].name }}</p>
                <p>{{ game[0].price }}$</p>
                <p>Cantidad: {{ game.length}}</p>  
                </div>
                

                <div>
                    <button @click="cartoStore.decreaseQuantity(game[0].id)">-</button>
                    <button @click="cartoStore.addGame(game[0])">+</button>
                    <button @click="cartoStore.removeGame(game[0].id)">Eliminar</button>
                </div>

            </div>
       
        </div>
        <p>Total: {{ cartoStore.totalPrice }}$</p>
    </div>
</template>

<style scoped>

.cartItem{
    margin: 5px;
    padding: 2px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    border: 1px solid black;
}
</style>