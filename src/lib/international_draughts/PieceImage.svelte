<script lang="ts">
  import calculateBackgroundColour from '#lib/utils/calculateBackgroundColour';
  import calculatePositionClass from '#lib/utils/calculatePositionClass';
  import calculateStrokeColour from '#lib/utils/calculateStrokeColour';

  export let piece;
  export let square;
  export let pov;

  let colour = calculateStrokeColour(piece.playerNumber, true);

  $: positionClass = calculatePositionClass(square, pov, 10, 10);
  $: background = calculateBackgroundColour(piece.playerNumber, piece.selected, true);
</script>

<div class={ 'piece ' + positionClass }>
  <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="37.5" stroke={colour} stroke-width="3" fill={background} />
    {#if piece.king}
      <polyline points="50,67 70,67 75,37 60,52 50,37 40,52 25,37 30,67 50,67" fill="none" stroke={colour} stroke-width="2"/>
    {/if}
  </svg>
</div>

<style lang="scss">
  @use '#lib/styles/international_draughts_position.scss' as international-draughts-position;

  .piece {
    position: absolute;
    width: 10%;
    height: 10%;
    transition: top 0.5s, left 0.5s;
    transition-timing-function: ease-out;
    z-index: 1;
  }
</style>

