<script setup>
const props=defineProps({
    game:Object
})

const emit=defineEmits(["afegirGame"])

const newGame=()=>{
    emit('afegirGame',props.game)
}
</script>
<template>
    <div class="cardGame">
        <img :src="game.image">
        <h3>{{ game.name }}</h3>
        <p>{{ game.price }} $</p>
        <button @click="newGame()">Afegir al Carret</button>
    </div>
</template>

<style scoped>

.cardGame {
    width: 300px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 10px;
    border:1px solid black;
    border-radius: 5px;
}

.cardGame img{
    width: 300px;
}
</style>