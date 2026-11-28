import React, { useEffect } from "react";
import { Field, ViewSize } from "../../hooks/types";
import { Col, Container, Row } from "react-bootstrap";
import {
  CheckCircle,
  Circle,
  Eye,
  EyeSlash,
  FilePlus,
  Folder,
  FolderMinus,
  FolderPlus,
  JournalAlbum,
} from "react-bootstrap-icons";

type CategoryItem = {
  id: string;
  name: string;
  isPublic?: boolean;
  subCategories?: CategoryItem[];
  [key: string]: unknown;
};

interface FolderViewProps {
  items: CategoryItem[];
  fields: Field[];
  selectItems?(items: string[]): void;
  selectSubItems?(items: string[]): void;
  contentSize?: ViewSize;
  addSubItem?(item: { id: string; name: string }): void;
}

const normalizeId = (value: unknown): string =>
  value === undefined || value === null ? "" : String(value);

const FolderViewCategory: React.FC<FolderViewProps> = (props) => {
  const { items, selectItems, selectSubItems, addSubItem } = props;
  const [selectedFolder, setSelectedFolder] = React.useState<string[]>([]);
  const [selectedSubFolder, setSelectedSubFolder] = React.useState<string[]>([]);
  const [openedFolder, setOpenedFolder] = React.useState<string[]>([]);

  const onFolderSelect = (e: string) => {
    if (selectedFolder.includes(e)) {
      setSelectedFolder(selectedFolder.filter((id) => id !== e));
    } else {
      setSelectedFolder(selectedFolder.concat(e));
    }
  };

  const onSubItemSelect = (e: string) => {
    if (selectedSubFolder.includes(e)) {
      setSelectedSubFolder(selectedSubFolder.filter((id) => id !== e));
    } else {
      setSelectedSubFolder(selectedSubFolder.concat(e));
    }
  };

  useEffect(() => {
    if (selectedSubFolder && selectSubItems) {
      selectSubItems(selectedSubFolder);
    }
  }, [selectedSubFolder, selectSubItems]);

  useEffect(() => {
    if (selectedFolder && selectItems) {
      selectItems(selectedFolder);
    }
  }, [selectedFolder, selectItems]);

  const renderCheckItem = (item: CategoryItem) => {
    const itemId = normalizeId(item.id);

    return (
      <>
        {selectedFolder.includes(itemId) || selectedSubFolder.includes(itemId) ? (
          <CheckCircle color="#7B89A1" size={20} />
        ) : (
          <Circle color="#7B89A1" size={20} />
        )}
      </>
    );
  };

  const onFolderClick = (item: CategoryItem) => {
    const subCategories = item.subCategories ?? [];

    if (subCategories.length === 0) {
      return;
    }

    const itemId = normalizeId(item.id);
    if (openedFolder.includes(itemId)) {
      setOpenedFolder(openedFolder.filter((id) => id !== itemId));
    } else {
      setOpenedFolder(openedFolder.concat(itemId));
    }
  };

  const renderFolder = (id: string) => {
    return (
      <>
        {openedFolder.includes(id) ? (
          <FolderMinus size={35} />
        ) : (
          <FolderPlus size={35} />
        )}
      </>
    );
  };

  const renderSubItems = (item: CategoryItem) => {
    const subCategories = item.subCategories ?? [];

    return (
      <>
        {subCategories.map((subItem) => (
          <Row key={normalizeId(subItem.id)}>
            <Col
              md={{ span: 1, offset: 1 }}
              onClick={() => onSubItemSelect(normalizeId(subItem.id))}
            >
              {renderCheckItem(subItem)}
            </Col>
            <Col key={"visible_" + normalizeId(subItem.id)} md={{ span: 1, offset: 0 }}>
              {subItem.isPublic ? <Eye size={20} /> : <EyeSlash size={20} />}
            </Col>
            <Col md={{ span: 1, offset: 0 }}>
              <JournalAlbum size={20} />
            </Col>
            <Col md={{ span: 3, offset: 0 }}>{subItem.name}</Col>
          </Row>
        ))}
      </>
    );
  };

  const onSubItemAdd = (item: CategoryItem) => {
    if (addSubItem) {
      addSubItem({
        id: normalizeId(item.id),
        name: typeof item.name === "string" ? item.name : "",
      });
    }
  };

  const viewMainContent = () => {
    return (
      <Container>
        {items.map((item) => {
          const itemId = normalizeId(item.id);
          const subCategories = item.subCategories ?? [];

          return (
            <div key={"_" + itemId}>
              <Row key={itemId}>
                <Col
                  key={"select_" + itemId}
                  md={{ span: 1, offset: 0 }}
                  onClick={() => onFolderSelect(itemId)}
                >
                  {renderCheckItem(item)}
                </Col>
                <Col key={"visible_" + itemId} md={{ span: 1, offset: 0 }}>
                  {item.isPublic ? <Eye size={25} /> : <EyeSlash size={25} />}
                </Col>
                <Col
                  key={"folder_" + itemId}
                  md={{ span: 1, offset: 0 }}
                  onClick={() => onFolderClick(item)}
                >
                  {subCategories.length === 0 ? (
                    <Folder size={35} />
                  ) : (
                    <>{renderFolder(itemId)}</>
                  )}
                </Col>
                <Col key={"folder_name_" + itemId} md={{ span: 3, offset: 0 }}>
                  {item.name}
                </Col>
                <Col
                  key={"add_" + itemId}
                  md={{ span: 1, offset: 0 }}
                  onClick={() => onSubItemAdd(item)}
                >
                  <FilePlus size={20} />
                </Col>
              </Row>
              {openedFolder.includes(itemId) ? renderSubItems(item) : <></>}
            </div>
          );
        })}
      </Container>
    );
  };

  return <>{viewMainContent()}</>;
};

export default FolderViewCategory;
