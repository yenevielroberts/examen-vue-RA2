<script setup>
import GameCard from '@/components/GameCard.vue';
import { CartStore } from '@/stores/CartStore';


const games=[
  {id:1, name:'Zelda: Tesrs of the kindom', price:60, image:'/img/zelda.png'},
  {id:2, name:'Elden ring', price:50, image:'/img/elden.png'},
  {id:3, name:'Super Mario bros. Wonder', price:45, image:'/img/mario.png'},
  {id:4, name:'CyberPunk 2077', price:40, image:'/img/cyberpunk.png'},
]

const storageGame= CartStore()
</script>

<template>
    <h1>Catàleg de jocs</h1>
    <div class="productCatalago">
          <div v-for="game in games" :key="game.id" >
        <GameCard 
        :game="game"
        @afegir-game="storageGame.addGame(game)"
        />

    </div> 
    </div>
 
</template>

<style scoped>

.productCatalago {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
}
</style>