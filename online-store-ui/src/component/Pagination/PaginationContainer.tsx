import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import CustomPagination from "./CustomPagination";
import PageSizeMenu from "./PageSizeMenu";

interface PaginationContainerProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  pageSizes: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const PaginationContainer: React.FC<PaginationContainerProps> = ({
  currentPage,
  pageSize,
  totalCount,
  pageSizes,
  onPageChange,
  onPageSizeChange,
}) => {

  const hadlePageSizes = (size: number) => {
    onPageChange(1);
    onPageSizeChange(size);
  }

  return (
    <Container>
      <Row>
        <Col md={{ span: 6, offset: 1 }}>
          <CustomPagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalCount={totalCount}
            onPageChange={onPageChange}
          />
        </Col>
        <Col md={{ span: 3, offset: 2 }}>
          <PageSizeMenu
            pageSize={pageSize}
            pageSizes={pageSizes}
            onChange={hadlePageSizes}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default PaginationContainer;
