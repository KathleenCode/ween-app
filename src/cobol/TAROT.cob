       IDENTIFICATION DIVISION.
       PROGRAM-ID. TAROT-READER.
       AUTHOR. THE-SPIRITS-OF-1959.
      *****************************************************************
      * CURSED TAROT CARD SELECTOR                                   *
      * RESURRECTED FROM THE MAINFRAME GRAVE                         *
      * THIS ANCIENT CODE DETERMINES YOUR FATE                       *
      *****************************************************************
       
       ENVIRONMENT DIVISION.
       
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  CARD-NUMBER            PIC 9 VALUE 0.
       01  RANDOM-SEED            PIC 9(8) VALUE 0.
       01  CURRENT-TIME.
           05  CT-HOURS           PIC 99.
           05  CT-MINUTES         PIC 99.
           05  CT-SECONDS         PIC 99.
           05  CT-HUNDREDTHS      PIC 99.
       
       01  CARD-NAMES.
           05  FILLER PIC X(20) VALUE "THE HAUNTED PUMPKIN".
           05  FILLER PIC X(20) VALUE "THE PHANTOM SPIRIT ".
           05  FILLER PIC X(20) VALUE "THE ZOMBIE HORDE   ".
           05  FILLER PIC X(20) VALUE "THE CURSED SPIDER  ".
           05  FILLER PIC X(20) VALUE "THE SKELETON KING  ".
       
       01  CARD-TABLE REDEFINES CARD-NAMES.
           05  CARD-NAME OCCURS 5 TIMES PIC X(20).
       
       01  GAME-NAMES.
           05  FILLER PIC X(20) VALUE "PUMPKIN-PANIC      ".
           05  FILLER PIC X(20) VALUE "GHOST-HUNT         ".
           05  FILLER PIC X(20) VALUE "ZOMBIE-ESCAPE      ".
           05  FILLER PIC X(20) VALUE "SPIDER-WEB         ".
           05  FILLER PIC X(20) VALUE "SKELETON-DANCE     ".
       
       01  GAME-TABLE REDEFINES GAME-NAMES.
           05  GAME-NAME OCCURS 5 TIMES PIC X(20).
       
       01  FORTUNES.
           05  FILLER PIC X(60) 
               VALUE "The spirits guide you to harvest cursed gourds...".
           05  FILLER PIC X(60)
               VALUE "Phantoms await your arrival in the haunted realm...".
           05  FILLER PIC X(60)
               VALUE "The undead rise and only you can escape their grasp".
           05  FILLER PIC X(60)
               VALUE "A spider's web of fate entangles your destiny...".
           05  FILLER PIC X(60)
               VALUE "The skeleton king demands you dance with death...".
       
       01  FORTUNE-TABLE REDEFINES FORTUNES.
           05  FORTUNE OCCURS 5 TIMES PIC X(60).
       
       PROCEDURE DIVISION.
       MAIN-PROCEDURE.
           PERFORM GENERATE-RANDOM-CARD
           PERFORM DISPLAY-CARD-READING
           STOP RUN.
       
       GENERATE-RANDOM-CARD.
           ACCEPT CURRENT-TIME FROM TIME
           COMPUTE RANDOM-SEED = 
               CT-HOURS * 10000 + CT-MINUTES * 100 + CT-SECONDS
           COMPUTE CARD-NUMBER = 
               FUNCTION MOD(RANDOM-SEED, 5) + 1.
       
       DISPLAY-CARD-READING.
           DISPLAY "CARD:" CARD-NUMBER
           DISPLAY "NAME:" CARD-NAME(CARD-NUMBER)
           DISPLAY "GAME:" GAME-NAME(CARD-NUMBER)
           DISPLAY "FORTUNE:" FORTUNE(CARD-NUMBER).
