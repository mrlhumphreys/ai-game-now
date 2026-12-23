<script lang="ts">
  import { browser } from '$app/env';
  import { PUBLIC_AI_SERVICE_URL } from '$app/env/public';

  import type Match from '#lib/international_draughts/interfaces/Match';
  import type Move from '#lib/international_draughts/interfaces/Move';
  import type Player from '#lib/international_draughts/interfaces/Player';

  import AiService from '#lib/services/AiService';
  import exists from '#lib/utils/exists';

  import buildMatchAttributes from '#lib/international_draughts/logic/buildMatchAttributes';
  import {
    touchSquare as matchTouchSquare,
    winner
  } from '#lib/international_draughts/logic/match';
  import piecesWithContext from '#lib/international_draughts/logic/piecesWithContext';

  import MatchBar from '#lib/shared/MatchBar.svelte';
  import Notification from '#lib/shared/Notification.svelte';
  import PieceImage from '#lib/international_draughts/PieceImage.svelte';
  import ResetControl from '#lib/shared/ResetControl.svelte';
  import SquareControl from '#lib/international_draughts/SquareControl.svelte';

  export let matchState: Match = getInitialMatchState();
  export let playerNumber: number = getPlayerNumber(matchState);
  export let aiPlayerNumber: number = getAiPlayerNumber(matchState);

  $: matchState;
  $: notification = matchState.notification;
  $: pieces = piecesWithContext(matchState.gameState);

  // state
  function saveState(state: Match): boolean {
    matchState = state;
    if (browser) {
      let data = JSON.stringify(state);
      window.localStorage.setItem("international_draughts", data);
    }
    return true;
  };

  function getState(): Match | null {
    if (browser) {
      let data = window.localStorage.getItem('international_draughts');
      if (data !== null) {
        return JSON.parse(data);
      } else {
        return null;
      }
    } else {
      return null;
    }
  };

  // getters
  function getPlayerNumber(state: Match): number {
    let player = state.players.find((p: Player) => { return p.name === "Player" });
    if (player !== undefined) {
      return player.playerNumber;
    } else {
      return 1;
    }
  };

  function getAiPlayerNumber(state: Match): number {
    let player = state.players.find((p: Player) => { return p.name === "Computer" });
    if (player !== undefined) {
      return player.playerNumber;
    } else {
      return 2;
    }
  };

  function getInitialMatchState(): Match {
    let state = getState();

    if (state !== null) {
      return state;
    } else {
      return buildMatchAttributes();
    }
  };

  // initializers
  function initializeAiTurn(): boolean {
    if (aiPlayerNumber === 1) {
      setTimeout(aiTurn, 2000);
    }
    return true;
  };

  initializeAiTurn();

  // ai action functions
  function aiMove(move: Move): boolean {
    move.legs.forEach((leg: number) => {
      matchTouchSquare(matchState, aiPlayerNumber, leg);
      saveState(matchState);
    });
    return true;
  };

  function aiTurn(): boolean {
    let aiService = new AiService(PUBLIC_AI_SERVICE_URL);
    let game = 'international_draughts';
    aiService.postMove(game, matchState.gameState, (move: Move): boolean => {
      if (exists(move)) {
        let func = () => aiMove(move);
        setTimeout(func, 1500); // delay so that it doesn't move straight after player moves
        return true;
      } else {
        return false;
      }
    }, (_: any): boolean => {
      if (browser) {
        alert("Something went wrong. Please try again later.");
      }
      return true;
    });
    return true;
  };

  // user action functions
  function touchSquare(squareId: number): boolean {
    matchTouchSquare(matchState, playerNumber, squareId);

    saveState(matchState);

    let lastActionKind = matchState.lastAction !== null && matchState.lastAction.kind
    let winnerPlayerNumber = winner(matchState);

    if (lastActionKind === 'move' && !exists(winnerPlayerNumber)) {
      aiTurn();
    }

    return true;
  };

  function touchReset(): boolean {
    let state = buildMatchAttributes();
    playerNumber = getPlayerNumber(state);
    aiPlayerNumber = getAiPlayerNumber(state);
    saveState(state);
    initializeAiTurn();
    return true;
  };
</script>

<div class="match international_draughts_match">
  <div class="international_draughts_board">
    {#each pieces as piece (piece.id)}
      <PieceImage piece={piece.piece} square={piece.square} pov={playerNumber} />
    {/each}
    {#each matchState.gameState.squares as square (square.id)}
      <SquareControl square={square} touchSquare={touchSquare} pov={playerNumber} />
    {/each}
  </div>
  <Notification notification={notification} />
  <MatchBar>
    <ResetControl touchReset={touchReset} />
  </MatchBar>
</div>

<style lang="scss">
  @use '#lib/styles/match.scss' as match;

  .international_draughts_match {
    @media only screen and (max-device-width: 480px) {
      width: 100%;
    }

    @media only screen and (min-device-width: 481px) {
      width: 760px;
    }
  }

  .international_draughts_board {
    @media only screen and (max-device-width: 480px) {
      height: 100vw;
    }

    @media only screen and (min-device-width: 481px) {
      height: 760px;
    }

    & {
      width: 100%;
      cursor: pointer;
      background-size: 100% 100%;
      background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2ZXJzaW9uPSIxLjEiIGhlaWdodD0iMTAwMCIgd2lkdGg9IjEwMDAiPiA8ZGVmcz4gPGcgaWQ9ImRhcmtfc3F1YXJlIj4gPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiM2MDYwNjAiIC8+IDwvZz4gPGcgaWQ9Im9kZF9yb3ciPiA8dXNlIHg9IjEwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjMwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjUwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjcwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjkwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8L2c+IDxnIGlkPSJldmVuX3JvdyI+IDx1c2UgeD0iMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjIwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjQwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjYwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8dXNlIHg9IjgwMCIgeT0iMCIgeGxpbms6aHJlZj0iI2Rhcmtfc3F1YXJlIiAvPiA8L2c+IDwvZGVmcz4gPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2QwZDBkMCIgLz4gPHVzZSB4PSIwIiB5PSIwIiB4bGluazpocmVmPSIjb2RkX3JvdyIgLz4gPHVzZSB4PSIwIiB5PSIxMDAiIHhsaW5rOmhyZWY9IiNldmVuX3JvdyIgLz4gPHVzZSB4PSIwIiB5PSIyMDAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPiA8dXNlIHg9IjAiIHk9IjMwMCIgeGxpbms6aHJlZj0iI2V2ZW5fcm93IiAvPiA8dXNlIHg9IjAiIHk9IjQwMCIgeGxpbms6aHJlZj0iI29kZF9yb3ciIC8+IDx1c2UgeD0iMCIgeT0iNTAwIiB4bGluazpocmVmPSIjZXZlbl9yb3ciIC8+IDx1c2UgeD0iMCIgeT0iNjAwIiB4bGluazpocmVmPSIjb2RkX3JvdyIgLz4gPHVzZSB4PSIwIiB5PSI3MDAiIHhsaW5rOmhyZWY9IiNldmVuX3JvdyIgLz4gPHVzZSB4PSIwIiB5PSI4MDAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPiA8dXNlIHg9IjAiIHk9IjkwMCIgeGxpbms6aHJlZj0iI2V2ZW5fcm93IiAvPjwvc3ZnPg==);
      position: relative;
    }
  }
</style>

