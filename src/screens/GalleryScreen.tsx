import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import {
  Box,
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  SectionHeader,
  Text,
} from "../design-system/components";
import { useTheme } from "../design-system/theme";
import { useAsyncData } from "../hooks/useAsyncData";
import { getGalleryAlbums } from "../services/gallery.service";
import type { GalleryAlbum } from "../types/models";

function formatMonthYear(value: string) {
  return new Date(value).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
}

function getAlbumPalette(index: number, theme: ReturnType<typeof useTheme>) {
  const palettes = [
    {
      background: theme.colors.primary,
      cloud: "rgba(111,247,246,0.26)",
      sticker: "rgba(255,224,135,0.45)",
    },
    {
      background: theme.colors.secondary,
      cloud: "rgba(255,255,255,0.18)",
      sticker: "rgba(255,218,214,0.42)",
    },
    {
      background: theme.colors.primary,
      cloud: "rgba(255,218,214,0.24)",
      sticker: "rgba(255,255,255,0.18)",
    },
  ];

  return palettes[index % palettes.length];
}

function AlbumPoster({
  album,
  index,
  large = false,
}: {
  album: GalleryAlbum;
  index: number;
  large?: boolean;
}) {
  const theme = useTheme();
  const palette = getAlbumPalette(index, theme);

  return (
    <Box
      radius="xl"
      style={{
        overflow: "hidden",
        minHeight: large ? 240 : 220,
        backgroundColor: palette.background,
      }}
    >
      <Box
        style={{
          position: "absolute",
          top: -20,
          right: -8,
          width: large ? 156 : 116,
          height: large ? 156 : 116,
          borderRadius: 999,
          backgroundColor: palette.cloud,
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -18,
          left: -12,
          width: large ? 128 : 94,
          height: large ? 128 : 94,
          borderRadius: 999,
          backgroundColor: palette.sticker,
        }}
      />
      <Box
        radius="pill"
        style={{
          position: "absolute",
          top: theme.spacing.lg,
          left: theme.spacing.lg,
          backgroundColor: "rgba(255,255,255,0.92)",
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          flexDirection: "row",
          alignItems: "center",
          gap: theme.spacing.xs,
        }}
      >
        <Ionicons name="images" size={14} color={theme.colors.primary} />
        <Text variant="label" color="primary">
          {album.itemCount} fotos
        </Text>
      </Box>
      <Box
        style={{
          flex: 1,
          justifyContent: "flex-end",
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.xl,
        }}
        gap="xs"
      >
        <Text variant="headline" style={{ color: theme.colors.buttonText }}>
          {album.title}
        </Text>
        <Text style={{ color: "rgba(255,255,255,0.86)" }}>
          {album.classroom} • {formatMonthYear(album.publishedAt)}
        </Text>
      </Box>
    </Box>
  );
}

function AlbumCard({
  album,
  index,
  selected,
  onPress,
  large = false,
}: {
  album: GalleryAlbum;
  index: number;
  selected: boolean;
  onPress: () => void;
  large?: boolean;
}) {
  const theme = useTheme();
  const rotation = index % 2 === 0 ? -1.5 : 1.5;

  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <Box
          radius="xl"
          backgroundColor="surface"
          borderColor={selected ? "primary" : "border"}
          borderWidth={selected ? 2 : 1}
          style={{
            padding: theme.spacing.md,
            paddingBottom: theme.spacing.xl,
            opacity: pressed ? 0.84 : 1,
            transform: [{ rotate: `${rotation}deg` }],
            ...theme.shadows.card,
          }}
          gap="lg"
        >
          <AlbumPoster album={album} index={index} large={large} />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: theme.spacing.md,
            }}
          >
            <Box gap="xs" style={{ flex: 1 }}>
              <Text variant="headline">{album.title}</Text>
              <Text color="mutedText">
                {formatMonthYear(album.publishedAt)} • {album.visibility}
              </Text>
            </Box>
            <Box
              radius="pill"
              style={{
                width: 48,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: theme.colors.primary,
              }}
            >
              <Ionicons
                name="arrow-forward"
                size={20}
                color={theme.colors.buttonText}
              />
            </Box>
          </View>
        </Box>
      )}
    </Pressable>
  );
}

export function GalleryScreen() {
  const theme = useTheme();
  const { data: items, loading, error, reload } = useAsyncData({
    loader: getGalleryAlbums,
    initialData: [],
    errorMessage: "Nao foi possivel carregar a galeria no momento.",
  });
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "Familias da turma" | "Comunidade escolar">("all");
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const filteredItems =
    visibilityFilter === "all"
      ? items
      : items.filter((item) => item.visibility === visibilityFilter);
  const selectedAlbum =
    filteredItems.find((item) => item.id === selectedAlbumId) ?? filteredItems[0];

  return (
    <Screen padded={false}>
      <Box style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.lg,
            paddingBottom: theme.spacing["3xl"] * 2,
            gap: theme.spacing.xl,
          }}
        >
          <Box gap="lg">
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: theme.spacing.lg,
              }}
            >
              <Box gap="sm" style={{ flex: 1 }}>
                <Box
                  radius="pill"
                  style={{
                    alignSelf: "flex-start",
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.sm,
                    backgroundColor: "rgba(111,247,246,0.28)",
                  }}
                >
                  <Text variant="label" color="secondary">
                    {selectedAlbum ? selectedAlbum.classroom : "Galeria"}
                  </Text>
                </Box>
                <Text variant="display">Nossas memorias</Text>
                <Text color="mutedText">
                  Capture cada sorriso e descoberta. Um registro afetuoso da jornada educativa das criancas.
                </Text>
              </Box>
            </View>

            <Box
              radius="pill"
              backgroundColor="surface"
              borderColor="border"
              borderWidth={1}
              style={{
                padding: 4,
                alignSelf: "flex-start",
                ...theme.shadows.card,
              }}
            >
              <View style={{ flexDirection: "row", gap: theme.spacing.xs }}>
                <Button
                  title="Fotos da minha turma"
                  variant={visibilityFilter === "Familias da turma" ? "primary" : "ghost"}
                  onPress={() => setVisibilityFilter("Familias da turma")}
                />
                <Button
                  title="Escola"
                  variant={visibilityFilter === "Comunidade escolar" ? "primary" : "ghost"}
                  onPress={() => setVisibilityFilter("Comunidade escolar")}
                />
                <Button
                  title="Todos"
                  variant={visibilityFilter === "all" ? "primary" : "ghost"}
                  onPress={() => setVisibilityFilter("all")}
                />
              </View>
            </Box>
          </Box>

          {loading ? (
            <LoadingState message="Carregando galeria..." />
          ) : error ? (
            <ErrorState
              title="Falha ao carregar"
              description={error}
              onRetry={() => void reload()}
            />
          ) : filteredItems.length === 0 ? (
            <EmptyState
              title="Nenhum album neste filtro"
              description="Ajuste a visibilidade para explorar outros registros publicados."
            />
          ) : (
            <>
              <View style={{ gap: theme.spacing.xl }}>
                <AlbumCard
                  album={selectedAlbum}
                  index={0}
                  selected
                  onPress={() => setSelectedAlbumId(selectedAlbum.id)}
                  large
                />

                {filteredItems
                  .filter((item) => item.id !== selectedAlbum.id)
                  .map((item, index) => (
                    <AlbumCard
                      key={item.id}
                      album={item}
                      index={index + 1}
                      selected={false}
                      onPress={() => setSelectedAlbumId(item.id)}
                    />
                  ))}
              </View>

              <Box
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: theme.spacing["2xl"],
                }}
                gap="md"
              >
                <Box
                  radius="pill"
                  backgroundColor="surface"
                  style={{
                    width: 76,
                    height: 76,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons
                    name="sparkles"
                    size={32}
                    color={theme.colors.primary}
                  />
                </Box>
                <Text variant="headline" align="center">
                  Muitas historias para contar
                </Text>
                <Text color="mutedText" align="center">
                  Continue navegando pelos albuns ou carregue registros anteriores.
                </Text>
                <Button title="Carregar anos anteriores" />
              </Box>
            </>
          )}
        </ScrollView>

        <Pressable
          style={{
            position: "absolute",
            right: theme.spacing.xl,
            bottom: theme.spacing["3xl"],
          }}
        >
          {({ pressed }) => (
            <Box
              radius="xl"
              style={{
                width: 64,
                height: 64,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: theme.colors.secondary,
                opacity: pressed ? 0.82 : 1,
                ...theme.shadows.card,
              }}
            >
              <Ionicons
                name="camera"
                size={28}
                color={theme.colors.buttonText}
              />
            </Box>
          )}
        </Pressable>
      </Box>
    </Screen>
  );
}
